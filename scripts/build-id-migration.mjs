import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const beforePath = path.join(rootDir, 'scripts', 'snapshots', 'roadmapData.before.json');
const afterPath = path.join(rootDir, 'src', 'data', 'roadmapData.json');
const outPath = path.join(rootDir, 'src', 'data', 'idMigration.json');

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

function collectFromElements(elements, levelId, out) {
  if (!Array.isArray(elements)) return;
  for (const el of elements) {
    if (!el) continue;
    if (el.type === 'checklist' && Array.isArray(el.items)) {
      for (const item of el.items) {
        if (item && item.id) {
          out.push({
            id: item.id,
            text: item.text || '',
            normText: normaliseText(item.text || ''),
            levelId,
          });
        }
      }
    } else if (el.type === 'callout' && el.checkId) {
      out.push({
        id: el.checkId,
        text: el.text || '',
        normText: normaliseText(el.text || ''),
        levelId,
      });
    }
  }
}

function collectAllCheckables(data) {
  const items = [];
  const seen = new Set();

  const pushUnique = (item) => {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      items.push(item);
    }
  };

  for (const level of data.levels || []) {
    const levelId = level.id;
    const temp = [];

    for (const sec of level.sections || []) {
      for (const mod of sec.modules || []) {
        collectFromElements(mod.elements, levelId, temp);
      }
    }

    if (level.capstone && Array.isArray(level.capstone.subBlocks)) {
      for (const sb of level.capstone.subBlocks) {
        collectFromElements(sb.elements, levelId, temp);
      }
    }

    if (level.assessment && Array.isArray(level.assessment.categories)) {
      for (const cat of level.assessment.categories) {
        collectFromElements(cat.elements, levelId, temp);
      }
    }

    if (level.interviewBank && Array.isArray(level.interviewBank.groups)) {
      for (const grp of level.interviewBank.groups) {
        for (const q of grp.questions || []) {
          if (q && q.id) {
            temp.push({
              id: q.id,
              text: q.question || '',
              normText: normaliseText(q.question || ''),
              levelId,
            });
          }
        }
      }
    }

    for (const item of temp) pushUnique(item);
  }

  for (const phase of data.phases || []) {
    const scopeId = `phase-${phase.phaseNum}`;
    const temp = [];

    if (phase.capstone && Array.isArray(phase.capstone.subBlocks)) {
      for (const sb of phase.capstone.subBlocks) {
        collectFromElements(sb.elements, scopeId, temp);
      }
    }

    if (phase.assessment && Array.isArray(phase.assessment.categories)) {
      for (const cat of phase.assessment.categories) {
        collectFromElements(cat.elements, scopeId, temp);
      }
    }

    if (Array.isArray(phase.appendix)) {
      for (const app of phase.appendix) {
        for (const sb of app.subBlocks || []) {
          collectFromElements(sb.elements, scopeId, temp);
        }
      }
    }

    for (const item of temp) pushUnique(item);
  }

  return items;
}

const beforeData = JSON.parse(fs.readFileSync(beforePath, 'utf-8'));
const afterData = JSON.parse(fs.readFileSync(afterPath, 'utf-8'));

const beforeItems = collectAllCheckables(beforeData);
const afterItems = collectAllCheckables(afterData);

const afterById = new Map();
const afterByNormText = new Map();
for (const item of afterItems) {
  afterById.set(item.id, item);
  if (!afterByNormText.has(item.normText)) {
    afterByNormText.set(item.normText, []);
  }
  afterByNormText.get(item.normText).push(item);
}

const migration = {};
let unchanged = 0;
let migrated = 0;
const dropped = [];

for (const oldItem of beforeItems) {
  const sameIdNew = afterById.get(oldItem.id);

  // 1. Exact ID + identical normalised text -> unchanged
  if (sameIdNew && sameIdNew.normText === oldItem.normText) {
    unchanged++;
    continue;
  }

  // 2. Look for an exact normalised-text match in the new dataset (prefer same level)
  const candidates = afterByNormText.get(oldItem.normText) || [];
  let match = candidates.find((c) => c.levelId === oldItem.levelId) || candidates[0];

  // If old ID is absent OR points to completely different text, migrate to matching new ID
  if (match && match.id !== oldItem.id) {
    migration[oldItem.id] = match.id;
    migrated++;
    continue;
  }

  // 3. Same ID still exists and text was slightly edited in place (e.g., 100 -> 115, reworded gate/assessment)
  if (sameIdNew && tokenOverlap(oldItem.normText, sameIdNew.normText) >= 0.4) {
    unchanged++;
    continue;
  }

  // 4. Special case: Appendix A heading changed from 100-question to 115-question,
  //    changing the prefix of its 5 items while slightly editing item 1 ("100" -> "115").
  if (oldItem.id.includes('100-question-master-bank')) {
    const candidateId = oldItem.id.replace(/100-question-master-bank/g, '115-question-master-bank');
    if (afterById.has(candidateId)) {
      migration[oldItem.id] = candidateId;
      migrated++;
      continue;
    }
  }

  // 5. Truly dropped item (expected for deleted 2.6 duplicates & moved L5 stretch goal)
  dropped.push(oldItem);
}

fs.writeFileSync(outPath, JSON.stringify(migration, null, 2) + '\n', 'utf-8');

console.log(`ID Migration Summary:`);
console.log(`  Before total : ${beforeItems.length}`);
console.log(`  After total  : ${afterItems.length}`);
console.log(`  Unchanged    : ${unchanged}`);
console.log(`  Migrated     : ${migrated}`);
console.log(`  Dropped      : ${dropped.length}`);
if (dropped.length > 0) {
  console.log(`\nDropped items:`);
  for (const d of dropped) {
    console.log(`  - [${d.levelId}] ${d.id}: ${d.text.slice(0, 90)}`);
  }
}
