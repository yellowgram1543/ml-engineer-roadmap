import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const v1BeforePath = path.join(rootDir, 'scripts', 'snapshots', 'dsaRoadmapData.before.json');
const v2BeforePath = path.join(rootDir, 'scripts', 'snapshots', 'dsaRoadmapData.iter2-before.json');
const afterPath = path.join(rootDir, 'src', 'data', 'dsaRoadmapData.json');
const remapPath = path.join(rootDir, 'scripts', 'checklist-remap.json');
const outPath = path.join(rootDir, 'src', 'data', 'dsaIdMigration.json');

function normaliseText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenOverlap(a, b) {
  const setA = new Set(a.split(' ').filter(Boolean));
  const setB = new Set(b.split(' ').filter(Boolean));
  if (setA.size === 0 || setB.size === 0) return 0;
  let shared = 0;
  for (const t of setA) {
    if (setB.has(t)) shared++;
  }
  return shared / Math.max(setA.size, setB.size);
}

function collectFromElements(elements, scope, kindPrefix, out) {
  if (!Array.isArray(elements)) return;
  for (const el of elements) {
    if (!el) continue;
    if (el.type === 'checklist' && Array.isArray(el.items)) {
      for (const item of el.items) {
        if (item && item.id && (item.kind === 'checklist' || item.kind === 'numbered')) {
          out.push({
            id: item.id,
            text: item.text || '',
            normText: normaliseText(item.text || ''),
            scope,
            kind: kindPrefix,
          });
        }
      }
    } else if (el.type === 'callout' && el.checkId) {
      out.push({
        id: el.checkId,
        text: el.text || '',
        normText: normaliseText(el.text || ''),
        scope,
        kind: 'gate',
      });
    }
  }
}

function collectAllDsaCheckables(data) {
  const items = [];
  const seen = new Set();

  const pushUnique = (item) => {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      items.push(item);
    }
  };

  for (const phase of data.phases || []) {
    const scope = phase.id;
    for (const block of phase.blocks || []) {
      for (const chk of block.checklist || []) {
        pushUnique({
          id: chk.id,
          text: chk.text || '',
          normText: normaliseText(chk.text || ''),
          scope,
          kind: 'checklist',
        });
      }
      for (const pr of block.practiceLadder || []) {
        pushUnique({
          id: pr.id,
          text: pr.problem || '',
          normText: normaliseText(pr.problem || ''),
          scope,
          kind: 'ladder',
        });
      }
      for (const t of block.practiceTasks || []) {
        pushUnique({
          id: t.id,
          text: t.text || '',
          normText: normaliseText(t.text || ''),
          scope,
          kind: 'task',
        });
      }
      if (block.gate && block.gate.id) {
        pushUnique({
          id: block.gate.id,
          text: block.gate.text || '',
          normText: normaliseText(block.gate.text || ''),
          scope,
          kind: 'gate',
        });
      }
    }

    if (phase.reviewDay && Array.isArray(phase.reviewDay.elements)) {
      const temp = [];
      collectFromElements(phase.reviewDay.elements, scope, 'review', temp);
      for (const item of temp) pushUnique(item);
    }
  }

  for (const trackKey of ['appliedTrack', 'placementTrack']) {
    const track = data[trackKey];
    if (!track || !Array.isArray(track.sections)) continue;
    for (const sec of track.sections) {
      const temp = [];
      collectFromElements(sec.elements, sec.id, trackKey, temp);
      for (const item of temp) pushUnique(item);
    }
  }

  return items;
}

function buildTextBasedMigration(beforeData, afterData) {
  const beforeItems = collectAllDsaCheckables(beforeData);
  const afterItems = collectAllDsaCheckables(afterData);

  const afterById = new Map();
  const afterByNormText = new Map();
  for (const item of afterItems) {
    afterById.set(item.id, item);
    if (!afterByNormText.has(item.normText)) {
      afterByNormText.set(item.normText, []);
    }
    afterByNormText.get(item.normText).push(item);
  }

  const migrate = {};
  const drop = [];
  let unchanged = 0;

  for (const oldItem of beforeItems) {
    const sameIdNew = afterById.get(oldItem.id);

    // 1. Exact same ID + exact same normalised text -> unchanged
    if (sameIdNew && sameIdNew.normText === oldItem.normText) {
      unchanged++;
      continue;
    }

    // 2. Look for an exact normalised-text match in the new dataset (prefer same phase/scope & kind)
    const candidates = afterByNormText.get(oldItem.normText) || [];
    const match =
      candidates.find((c) => c.scope === oldItem.scope && c.kind === oldItem.kind) ||
      candidates.find((c) => c.scope === oldItem.scope) ||
      candidates.find((c) => c.kind === oldItem.kind) ||
      candidates[0];

    if (match && match.id !== oldItem.id) {
      migrate[oldItem.id] = match.id;
      continue;
    }

    // 3. Same ID exists and is a slightly reworded gate / review-day / appliedTrack item
    if (
      sameIdNew &&
      (oldItem.kind === 'gate' || oldItem.kind === 'review' || oldItem.kind === 'appliedTrack') &&
      tokenOverlap(oldItem.normText, sameIdNew.normText) >= 0.35
    ) {
      unchanged++;
      continue;
    }

    // 4. Otherwise, item was replaced or removed -> drop
    drop.push(oldItem.id);
  }

  return { migrate, drop, unchanged, beforeItems, afterItems };
}

function buildIter2ChecklistMigration(v2Data, v3Data, checklistRemap) {
  const v3Checkables = new Set(collectAllDsaCheckables(v3Data).map((x) => x.id));
  const migrate = {};
  const keep = [];
  const drop = [];
  let unchanged = 0;

  for (const phase of v2Data.phases || []) {
    for (const block of phase.blocks || []) {
      const blockRemap = checklistRemap[block.id] || {};
      const oldChecklist = block.checklist || [];
      if (oldChecklist.length === 0) continue;

      for (let idx = 0; idx < oldChecklist.length; idx++) {
        const pos = idx + 1;
        const oldId = oldChecklist[idx].id;
        const mappedPos = blockRemap[String(pos)];

        if (mappedPos === undefined || mappedPos === null) {
          drop.push(oldId);
          continue;
        }

        const newId = `${block.id}-chk-${mappedPos}`;
        if (!v3Checkables.has(newId)) {
          throw new Error(`Invalid checklist remap target: ${oldId} -> ${newId} does not exist in v3 data.`);
        }

        if (newId === oldId) {
          keep.push(oldId);
          unchanged++;
        } else {
          migrate[oldId] = newId;
        }
      }
    }
  }

  // Count unchanged non-checklist items from v2 -> v3
  const v2Items = collectAllDsaCheckables(v2Data);
  for (const item of v2Items) {
    if (item.kind !== 'checklist') {
      if (v3Checkables.has(item.id)) {
        unchanged++;
      } else {
        drop.push(item.id);
      }
    }
  }

  return { migrate, keep, drop, unchanged };
}

function composeMigrations(iter1, iter2, v1Items, v3Checkables) {
  const iter1DropSet = new Set(iter1.drop);
  const iter2DropSet = new Set(iter2.drop);

  const migrate = {};
  const drop = [];
  let unchanged = 0;

  for (const item of v1Items) {
    const id = item.id;

    // Hop 1: v1 -> v2
    if (iter1DropSet.has(id)) {
      drop.push(id);
      continue;
    }
    const v2Id = iter1.migrate[id] ?? id;

    // Hop 2: v2 -> v3
    if (iter2DropSet.has(v2Id)) {
      drop.push(id);
      continue;
    }
    const v3Id = iter2.migrate[v2Id] ?? v2Id;

    if (!v3Checkables.has(v3Id)) {
      drop.push(id);
      continue;
    }

    if (v3Id === id) {
      unchanged++;
    } else {
      migrate[id] = v3Id;
    }
  }

  // Also include v2-only IDs (e.g. Iteration-1 new checklist items) in top-level migrate/drop
  // ONLY if they aren't already v1 IDs — wait: keep composed v1->v3 clean, while iter2 holds all v2->v3!
  // Let's verify: any v2 user runs `iter2`, any v1 user runs `iter1` then `iter2` (identical to composed v1->v3).
  return { migrate, drop, unchanged };
}

const v1Data = JSON.parse(fs.readFileSync(v1BeforePath, 'utf-8'));
const v2Data = JSON.parse(fs.readFileSync(v2BeforePath, 'utf-8'));
const v3Data = JSON.parse(fs.readFileSync(afterPath, 'utf-8'));
const checklistRemap = JSON.parse(fs.readFileSync(remapPath, 'utf-8'));

const v3Items = collectAllDsaCheckables(v3Data);
const v3Checkables = new Set(v3Items.map((x) => x.id));

const iter1 = buildTextBasedMigration(v1Data, v2Data);
const iter2 = buildIter2ChecklistMigration(v2Data, v3Data, checklistRemap);
const composed = composeMigrations(iter1, iter2, iter1.beforeItems, v3Checkables);

// Safety check: every value in migrate, iter2.migrate must exist in v3Checkables
for (const [k, v] of Object.entries(composed.migrate)) {
  if (!v3Checkables.has(v)) {
    throw new Error(`Composed migrate target missing in v3: ${k} -> ${v}`);
  }
}
for (const [k, v] of Object.entries(iter2.migrate)) {
  if (!v3Checkables.has(v)) {
    throw new Error(`Iter2 migrate target missing in v3: ${k} -> ${v}`);
  }
}

const output = {
  migrate: composed.migrate,
  drop: composed.drop,
  iter1: {
    migrate: iter1.migrate,
    drop: iter1.drop,
  },
  iter2: {
    migrate: iter2.migrate,
    keep: iter2.keep,
    drop: iter2.drop,
  },
};

fs.writeFileSync(outPath, JSON.stringify(output, null, 2) + '\n', 'utf-8');

console.log('DSA ID migration generated:', outPath);
console.log(`- v1 checkables: ${iter1.beforeItems.length}`);
console.log(`- v2 checkables: ${iter1.afterItems.length}`);
console.log(`- v3 checkables: ${v3Items.length}`);
console.log('\nIteration 1 (v1 -> v2):');
console.log(`  migrated: ${Object.keys(iter1.migrate).length}, dropped: ${iter1.drop.length}, unchanged: ${iter1.unchanged}`);
console.log('\nIteration 2 (v2 -> v3):');
console.log(`  migrated: ${Object.keys(iter2.migrate).length}, dropped: ${iter2.drop.length}, unchanged: ${iter2.unchanged}`);
console.log('\nComposed (v1 -> v3, single-hop):');
console.log(`  migrated: ${Object.keys(composed.migrate).length}, dropped: ${composed.drop.length}, unchanged: ${composed.unchanged}`);

if (iter2.drop.length > 0) {
  const v2ById = new Map(collectAllDsaCheckables(v2Data).map((x) => [x.id, x.text]));
  console.log('\nDropped in Iteration 2:');
  for (const id of iter2.drop) {
    console.log(`  ${id}  ("${(v2ById.get(id) || '').slice(0, 70)}")`);
  }
}
