import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const beforePath = path.join(rootDir, 'scripts', 'snapshots', 'dsaRoadmapData.before.json');
const afterPath = path.join(rootDir, 'src', 'data', 'dsaRoadmapData.json');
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

const beforeData = JSON.parse(fs.readFileSync(beforePath, 'utf-8'));
const afterData = JSON.parse(fs.readFileSync(afterPath, 'utf-8'));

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
  let match =
    candidates.find((c) => c.scope === oldItem.scope && c.kind === oldItem.kind) ||
    candidates.find((c) => c.scope === oldItem.scope) ||
    candidates.find((c) => c.kind === oldItem.kind) ||
    candidates[0];

  if (match && match.id !== oldItem.id) {
    migrate[oldItem.id] = match.id;
    continue;
  }

  // 3. Same ID exists and is a slightly reworded gate / review-day / appliedTrack item (high token overlap)
  if (
    sameIdNew &&
    (oldItem.kind === 'gate' || oldItem.kind === 'review' || oldItem.kind === 'appliedTrack') &&
    tokenOverlap(oldItem.normText, sameIdNew.normText) >= 0.35
  ) {
    unchanged++;
    continue;
  }

  // 4. Otherwise, item was replaced or removed -> drop (never keep tick on changed item)
  drop.push(oldItem.id);
}

const output = { migrate, drop };
fs.writeFileSync(outPath, JSON.stringify(output, null, 2) + '\n', 'utf-8');

console.log('DSA ID migration generated:', outPath);
console.log(`- Before checkables: ${beforeItems.length}`);
console.log(`- After checkables:  ${afterItems.length}`);
console.log(`- Unchanged:         ${unchanged}`);
console.log(`- Migrated:          ${Object.keys(migrate).length}`);
console.log(`- Dropped:           ${drop.length}`);
if (Object.keys(migrate).length > 0) {
  console.log('\nMigrated mappings:');
  for (const [k, v] of Object.entries(migrate)) {
    const oldText = beforeItems.find((x) => x.id === k)?.text || '';
    console.log(`  ${k} -> ${v}  ("${oldText.slice(0, 60)}")`);
  }
}
if (drop.length > 0) {
  console.log('\nDropped IDs:');
  for (const id of drop) {
    const oldText = beforeItems.find((x) => x.id === id)?.text || '';
    console.log(`  ${id}  ("${oldText.slice(0, 60)}")`);
  }
}
