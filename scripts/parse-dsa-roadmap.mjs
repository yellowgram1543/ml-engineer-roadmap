import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isStriver180 } from './striver-catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dsaDir = path.join(rootDir, 'dsa files');

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
}

function parseTable(tableLines) {
  const cleaned = tableLines
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|') && l.endsWith('|'));
  if (cleaned.length < 2) return null;
  const parseRow = (row) =>
    row
      .slice(1, -1)
      .split(/(?<!\\)\|/)
      .map((c) => c.replace(/\\\|/g, '|').trim());
  const headers = parseRow(cleaned[0]);
  const rows = [];
  for (let i = 2; i < cleaned.length; i++) {
    rows.push(parseRow(cleaned[i]));
  }
  return { headers, rows };
}

function getPacingTimes(problemTitle, tier, rawTarget) {
  const norm = (problemTitle || '').toLowerCase();

  // Explicit overrides from user image
  if (norm.includes('next permutation')) return { target: '35 min', maxTime: '50 min' };
  if (norm.includes('rotate image')) return { target: '30 min', maxTime: '40 min' };
  if (norm.includes('3sum') && !norm.includes('closest')) return { target: '50 min', maxTime: '65 min' };
  if (norm.includes('container with most water')) return { target: '30 min', maxTime: '40 min' };
  if (norm.includes('rotate array')) return { target: '30 min', maxTime: '40 min' };
  if (norm.includes('duplicate number')) return { target: '40 min', maxTime: '50 min' };
  if (norm.includes('repeat and missing')) return { target: '35 min', maxTime: '45 min' };
  if (norm.includes('trapping rain water')) return { target: '50 min', maxTime: '65 min' };

  // Tier-based logic derivation pacing
  const t = (tier || '').toLowerCase();
  if (t === 'easy') {
    return { target: '20 min', maxTime: '30 min' };
  } else if (t === 'hard' || t === 'challenge') {
    if (
      norm.includes('median of two') ||
      norm.includes('sudoku') ||
      norm.includes('alien') ||
      norm.includes('burst balloons') ||
      norm.includes('profitable schemes') ||
      norm.includes('wear different hats') ||
      norm.includes('cherry pickup') ||
      norm.includes('count of smaller numbers')
    ) {
      return { target: '55 min', maxTime: '75 min' };
    }
    return { target: '50 min', maxTime: '65 min' };
  } else {
    // Medium
    if (norm.includes('4sum') || norm.includes('lru cache') || norm.includes('lfu cache') || norm.includes('word break') || norm.includes('reverse nodes') || norm.includes('k-group')) {
      return { target: '40 min', maxTime: '55 min' };
    }
    return { target: '35 min', maxTime: '45 min' };
  }
}

function parseContentElements(lines, idPrefix, allCheckableIds) {
  const elements = [];
  let i = 0;
  let itemCounter = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim() || 'text';
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      elements.push({
        type: 'code',
        lang,
        code: codeLines.join('\n'),
      });
      continue;
    }

    // Display math block $$
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        elements.push({
          type: 'math',
          latex: trimmed.slice(2, -2).trim(),
        });
        i++;
        continue;
      }
      const mathLines = [];
      if (trimmed.length > 2) mathLines.push(trimmed.slice(2));
      i++;
      while (i < lines.length && !lines[i].trim().endsWith('$$')) {
        mathLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) {
        const last = lines[i].trim().slice(0, -2);
        if (last) mathLines.push(last);
        i++;
      }
      elements.push({
        type: 'math',
        latex: mathLines.join('\n').trim(),
      });
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const table = parseTable(tableLines);
      if (table) {
        elements.push({
          type: 'table',
          headers: table.headers,
          rows: table.rows,
        });
      }
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const text = quoteLines.join(' ');
      const isGate = text.toLowerCase().includes('gate') || text.toLowerCase().includes('checkpoint');
      let checkId = null;
      if (isGate) {
        itemCounter++;
        checkId = `${idPrefix}-gate-${itemCounter}`;
        allCheckableIds.push(checkId);
      }
      elements.push({
        type: 'callout',
        variant: isGate ? 'gate' : 'info',
        text,
        checkId,
      });
      continue;
    }

    // Subheadings (### or ####)
    if (trimmed.startsWith('### ') || trimmed.startsWith('#### ')) {
      const isH4 = trimmed.startsWith('#### ');
      const title = trimmed.replace(/^#{3,4}\s+/, '').trim();
      elements.push({
        type: 'subheading',
        variant: isH4 ? 'group' : 'practice',
        title,
        subtitle: null,
      });
      i++;
      continue;
    }

    // Skip redundant Format paragraph if present
    if (trimmed.startsWith('**Format.**')) {
      i++;
      continue;
    }

    // Checklist or bullet list
    if (trimmed.startsWith('- [ ]') || trimmed.startsWith('- [x]') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const items = [];
      while (i < lines.length) {
        const l = lines[i].trim();
        if (l.startsWith('- [ ]') || l.startsWith('- [x]')) {
          const itemText = l.replace(/^-\s*\[[ xX]\]\s*/, '').trim();
          itemCounter++;
          const cid = `${idPrefix}-chk-${itemCounter}`;
          allCheckableIds.push(cid);
          items.push({ id: cid, text: itemText, kind: 'checklist' });
          i++;
        } else if (l.startsWith('- ') || l.startsWith('* ')) {
          const itemText = l.replace(/^[-*]\s+/, '').trim();
          itemCounter++;
          const cid = `${idPrefix}-bullet-${itemCounter}`;
          items.push({ id: cid, text: itemText, kind: 'bullet' });
          i++;
        } else {
          break;
        }
      }
      if (items.length > 0) {
        elements.push({
          type: 'checklist',
          groupType: 'study',
          items,
        });
      }
      continue;
    }

    // Numbered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const l = lines[i].trim();
        const text = l.replace(/^\d+\.\s+/, '').trim();
        itemCounter++;
        const cid = `${idPrefix}-num-${itemCounter}`;
        allCheckableIds.push(cid);
        items.push({ id: cid, text, kind: 'numbered' });
        i++;
      }
      elements.push({
        type: 'checklist',
        groupType: 'practice',
        items,
      });
      continue;
    }

    // Regular paragraph
    elements.push({
      type: 'paragraph',
      text: trimmed,
    });
    i++;
  }

  return elements;
}

function splitByHeading(lines, levelPrefix) {
  const blocks = [];
  let current = { heading: null, lines: [] };
  let inCode = false;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
    }
    if (!inCode && line.startsWith(levelPrefix + ' ') && !line.startsWith(levelPrefix + '#')) {
      if (current.heading !== null || current.lines.length > 0) {
        blocks.push(current);
      }
      current = { heading: line.slice(levelPrefix.length + 1).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading !== null || current.lines.length > 0) {
    blocks.push(current);
  }
  return blocks;
}

// ─────────────────────────────────────────────────────────────
// Parse README.md
// ─────────────────────────────────────────────────────────────
function parseReadme(allCheckableIds) {
  const content = fs.readFileSync(path.join(dsaDir, 'README.md'), 'utf8');
  const lines = content.split(/\r?\n/);
  const sections = splitByHeading(lines, '##');

  const dailyLoop = [];
  const tenRules = [];
  const masteryLadder = [];
  const schedule = [];
  const checkpoints = [];

  for (const sec of sections) {
    const h = (sec.heading || '').toLowerCase();
    if (h.includes('daily loop')) {
      const tbl = parseTable(sec.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 3) {
            dailyLoop.push({
              slot: row[0],
              time: row[1],
              activity: row[2],
            });
          }
        }
      }
    } else if (h.includes('ten rules')) {
      let rNum = 1;
      for (const line of sec.lines) {
        const m = line.trim().match(/^(\d+)\.\s+\*\*([^*]+)\*\*(.*)$/);
        if (m) {
          tenRules.push({
            number: parseInt(m[1], 10),
            title: m[2].trim(),
            rule: m[3].replace(/^[\s,;—–-]+/, '').trim(),
          });
          rNum++;
        }
      }
    } else if (h.includes('mastery ladder')) {
      const tbl = parseTable(sec.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 3) {
            masteryLadder.push({
              tier: row[0].replace(/\*\*/g, ''),
              meaning: row[1],
              evidence: row[2],
            });
          }
        }
      }
    } else if (h.includes('week-by-week schedule')) {
      const tbl = parseTable(sec.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 5) {
            schedule.push({
              week: parseInt(row[0], 10) || 0,
              days: row[1],
              phase: row[2],
              blocks: row[3],
              checkpoint: row[4],
            });
          }
        }
      }
    } else if (h.includes('checkpoints')) {
      const tbl = parseTable(sec.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 4) {
            const dayNum = parseInt(row[1], 10) || 0;
            checkpoints.push({
              checkpoint: row[0].replace(/\*\*/g, ''),
              day: dayNum,
              format: row[2],
              content: row[3],
            });
          }
        }
      }
    }
  }

  return { dailyLoop, tenRules, masteryLadder, schedule, checkpoints };
}

// ─────────────────────────────────────────────────────────────
// Parse a Block from a Phase file
// ─────────────────────────────────────────────────────────────
function parseBlockSection(blockHeading, blockLines, phaseId, phaseName, allCheckableIds) {
  // e.g. "Block A1 — The Python floor · Days 1–2"
  const m = blockHeading.match(/^Block\s+([A-E]\d+)\s*[—–-]\s*(.*?)(?:\s*[·•]\s*(Days?\s*[\d–-]+))?$/i);
  const code = m ? m[1].toUpperCase() : slugify(blockHeading);
  const title = m ? m[2].trim() : blockHeading;
  const days = m && m[3] ? m[3].trim() : '';
  const id = `block-${code.toLowerCase()}`;

  let objective = '';
  const patternCards = [];
  const checklist = [];
  const conceptDrill = [];
  const practiceLadder = [];
  const practiceTasks = [];
  const interviewProbes = [];
  let gate = null;
  const blockCheckables = [];

  const subSections = splitByHeading(blockLines, '###');

  // Any intro lines before first ###
  const introLines = subSections[0]?.heading === null ? subSections[0].lines : [];
  for (const line of introLines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('**Objective.**')) {
      objective = trimmed.replace(/^\*\*Objective\.\*\*\s*/, '').trim();
    }
  }

  for (const sub of subSections) {
    const rawSubH = sub.heading || '';
    const subH = rawSubH.toLowerCase();

    // What interviewers probe (no checkable IDs)
    if (subH.startsWith('what interviewers probe')) {
      for (const line of sub.lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          interviewProbes.push(trimmed.replace(/^[-*]\s+/, '').trim());
        }
      }
      continue;
    }

    // Pattern card
    if (subH.startsWith('pattern card')) {
      const pTitle = rawSubH.replace(/^Pattern card\s*[—–-]?\s*/i, '').trim() || 'Pattern card';
      const tbl = parseTable(sub.lines);
      const text = sub.lines.filter((l) => !l.trim().startsWith('|')).join('\n').trim();
      patternCards.push({
        title: pTitle,
        table: tbl,
        text: text || undefined,
      });
      continue;
    }

    // Learn checklist
    if (subH.includes('checklist') || subH.includes('learn')) {
      let chkCounter = 0;
      const groupRe = /^\*\*(Concept|Operations|Templates|Variants|Pitfalls|Proof)\*\*\s*—\s*/;
      for (const line of sub.lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('- [ ]') || trimmed.startsWith('- [x]') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          chkCounter++;
          const rawText = trimmed.replace(/^[-*]\s*(?:\[[ xX]\]\s*)?/, '').trim();
          const groupMatch = rawText.match(groupRe);
          const group = groupMatch ? groupMatch[1] : 'Other';
          const text = groupMatch ? rawText.slice(groupMatch[0].length).trim() : rawText;
          const cid = `${id}-chk-${chkCounter}`;
          checklist.push({ id: cid, text, group });
          blockCheckables.push(cid);
          allCheckableIds.push(cid);
        }
      }
      continue;
    }

    // Concept drill
    if (subH.includes('concept drill') || subH.includes('drill')) {
      const tbl = parseTable(sub.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 2) {
            conceptDrill.push({
              question: row[0],
              answer: row[1],
            });
          }
        }
      }
      continue;
    }

    // Practice ladder
    if (subH.includes('practice ladder') || subH.includes('ladder')) {
      const tbl = parseTable(sub.lines);
      if (tbl) {
        let probCounter = 0;
        for (const row of tbl.rows) {
          if (row.length >= 4) {
            probCounter++;
            const cid = `${id}-ladder-${probCounter}`;
            const pacing = getPacingTimes(row[1], row[0], row[3]);
            practiceLadder.push({
              id: cid,
              tier: row[0],
              problem: row[1],
              cue: row[2],
              target: pacing.target,
              maxTime: pacing.maxTime,
              striver180: isStriver180(row[1]),
            });
            blockCheckables.push(cid);
            allCheckableIds.push(cid);
          }
        }
      }
      continue;
    }

    // Practice tasks (numbered)
    if (subH.includes('practice tasks') || subH.includes('practice')) {
      let tCounter = 0;
      for (const line of sub.lines) {
        const trimmed = line.trim();
        const numMatch = trimmed.match(/^\d+\.\s+(.+)$/);
        const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
        if (numMatch || bulletMatch) {
          tCounter++;
          const text = (numMatch ? numMatch[1] : bulletMatch[1]).trim();
          const cid = `${id}-task-${tCounter}`;
          practiceTasks.push({ id: cid, text });
          blockCheckables.push(cid);
          allCheckableIds.push(cid);
        }
      }
      continue;
    }
  }

  // Look for Gate in blockLines
  for (let j = 0; j < blockLines.length; j++) {
    const line = blockLines[j].trim();
    if (line.startsWith('>') && line.includes('Gate')) {
      const quoteLines = [];
      while (j < blockLines.length && blockLines[j].trim().startsWith('>')) {
        quoteLines.push(blockLines[j].trim().replace(/^>\s?/, ''));
        j++;
      }
      const fullText = quoteLines.join(' ');
      const gateMatch = fullText.match(/\*\*Gate\s+([A-E§\d]+)\.\*\*\s*(.*)/i);
      const gateTitle = gateMatch ? `Gate ${gateMatch[1]}` : `Gate ${code}`;
      const gateText = gateMatch ? gateMatch[2] : fullText;
      const cid = `${id}-gate`;
      gate = { id: cid, title: gateTitle, text: gateText };
      blockCheckables.push(cid);
      allCheckableIds.push(cid);
      break;
    }
  }

  const elements = parseContentElements(blockLines, id, []);

  return {
    id,
    code,
    phaseId,
    phaseName,
    title,
    days,
    objective,
    patternCards,
    checklist,
    conceptDrill,
    practiceLadder,
    practiceTasks,
    interviewProbes,
    gate,
    elements,
    checkableIds: blockCheckables,
  };
}

// ─────────────────────────────────────────────────────────────
// Parse Phase File (Part 01–05)
// ─────────────────────────────────────────────────────────────
function parsePhaseFile(fileName, phaseLetter, allCheckableIds) {
  const filePath = path.join(dsaDir, fileName);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  // Top header: # PHASE A — FOUNDATIONS AND LINEAR STRUCTURES
  let name = `Phase ${phaseLetter}`;
  let days = '';
  let blocksLabel = '';
  let goal = '';
  let prerequisites = '';
  const dashboard = {};

  const phaseId = `phase-${phaseLetter.toLowerCase()}`;
  const phaseCheckables = [];

  for (let i = 0; i < Math.min(lines.length, 30); i++) {
    const l = lines[i].trim();
    if (l.startsWith('# PHASE')) {
      const match = l.match(/^#\s*PHASE\s+[A-E]\s*[—–-]\s*(.*)$/i);
      if (match) name = match[1].trim();
    } else if (l.startsWith('**DSA 100-Day Plan')) {
      const parts = l.replace(/\*\*/g, '').split('·').map((p) => p.trim());
      for (const p of parts) {
        if (/days?\s*[\d–-]+/i.test(p)) days = p;
        if (/blocks?\s*[A-E\d–-]+/i.test(p)) blocksLabel = p;
      }
    } else if (l.startsWith('> **Phase goal.**')) {
      goal = l.replace(/^>\s*\*\*Phase goal\.\*\*\s*/, '').trim();
    } else if (l.startsWith('**Prerequisites.**')) {
      prerequisites = l.replace(/^\*\*Prerequisites\.\*\*\s*/, '').trim();
    }
  }

  const h2Sections = splitByHeading(lines, '##');
  const blocks = [];
  let reviewDay = null;

  for (const sec of h2Sections) {
    const h = (sec.heading || '').trim();
    const hLower = h.toLowerCase();

    if (hLower.includes('phase dashboard')) {
      const tbl = parseTable(sec.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 2) {
            dashboard[row[0].replace(/\*\*/g, '').trim()] = row[1];
          }
        }
      }
    } else if (hLower.startsWith('block ')) {
      const parsedBlock = parseBlockSection(h, sec.lines, phaseId, name, allCheckableIds);
      blocks.push(parsedBlock);
      phaseCheckables.push(...parsedBlock.checkableIds);
    } else if (hLower.includes('review day') || hLower.includes('after day 100')) {
      const rId = `${phaseId}-review`;
      const rCheckables = [];
      const rElements = parseContentElements(sec.lines, rId, rCheckables);
      allCheckableIds.push(...rCheckables);
      phaseCheckables.push(...rCheckables);
      reviewDay = {
        title: h,
        elements: rElements,
        checkableIds: rCheckables,
      };
    }
  }

  return {
    id: phaseId,
    code: phaseLetter.toUpperCase(),
    name,
    days,
    blocksLabel,
    goal,
    prerequisites,
    dashboard,
    blocks,
    reviewDay,
    checkableIds: phaseCheckables,
  };
}

// ─────────────────────────────────────────────────────────────
// Parse Part 06: Applied Scientist Track
// ─────────────────────────────────────────────────────────────
function parseAppliedTrack(allCheckableIds) {
  const filePath = path.join(dsaDir, 'part-06-applied-scientist-track.md');
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  const title = 'The Applied Scientist Track';
  const subtitle = 'ML coding · SQL · ML theory · Probability · Experimentation · ML system design · CS fundamentals';
  let intro = '';
  let roleMatrix = null;

  for (let i = 0; i < Math.min(lines.length, 25); i++) {
    const l = lines[i].trim();
    if (l.startsWith('> **How to use this file.**')) {
      intro = l.replace(/^>\s*/, '').trim();
    }
  }

  const h2Sections = splitByHeading(lines, '##');
  const sections = [];
  const trackCheckables = [];

  // Check intro lines before first ## for role matrix table
  const introSec = h2Sections.find((s) => s.heading === null);
  if (introSec) {
    const tbl = parseTable(introSec.lines);
    if (tbl) roleMatrix = tbl;
  }

  for (const sec of h2Sections) {
    const h = (sec.heading || '').trim();
    if (!h) continue;

    // Check if table in first section is role matrix
    if (h.includes('Who needs what') || (roleMatrix === null && h.startsWith('§1'))) {
      // look for role matrix table
      const tbl = parseTable(sec.lines);
      if (tbl && tbl.headers.some((x) => x.toLowerCase().includes('role'))) {
        roleMatrix = tbl;
      }
    }

    const m = h.match(/^(?:§|A\s*)?(\d+)\s*[—–-]\s*(.*)$/);
    const sectionNum = m ? m[1] : slugify(h);
    const secTitle = m ? m[2].trim() : h;
    const secId = `applied-sec-${sectionNum}`;

    let format = '';
    for (const l of sec.lines) {
      if (l.trim().startsWith('**Format.**')) {
        format = l.trim().replace(/^\*\*Format\.\*\*\s*/, '').trim();
        break;
      }
    }

    const secCheckables = [];
    const elements = parseContentElements(sec.lines, secId, secCheckables);
    allCheckableIds.push(...secCheckables);
    trackCheckables.push(...secCheckables);

    sections.push({
      id: secId,
      sectionNum,
      title: secTitle,
      format,
      elements,
      checkableIds: secCheckables,
    });
  }

  return {
    title,
    subtitle,
    intro,
    roleMatrix,
    sections,
    checkableIds: trackCheckables,
  };
}

// ─────────────────────────────────────────────────────────────
// Parse Part 08: Placement Track
// ─────────────────────────────────────────────────────────────
function parsePlacementTrack(allCheckableIds) {
  const filePath = path.join(dsaDir, 'part-08-placement-track.md');
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  const title = 'The Placement Track';
  const subtitle = 'Online assessments · Aptitude · Contests · Debugging · HLD primer · Resume · OA extras';
  let intro = '';
  let roleMatrix = null;

  for (let i = 0; i < Math.min(lines.length, 25); i++) {
    const l = lines[i].trim();
    if (l.startsWith('> **How to use this file.**')) {
      intro = l.replace(/^>\s*/, '').trim();
    }
  }

  const h2Sections = splitByHeading(lines, '##');
  const sections = [];
  const trackCheckables = [];

  const introSec = h2Sections.find((s) => s.heading === null);
  if (introSec) {
    const tbl = parseTable(introSec.lines);
    if (tbl) roleMatrix = tbl;
  }

  for (const sec of h2Sections) {
    const h = (sec.heading || '').trim();
    if (!h) continue;

    if (h.includes('Who needs what') || (roleMatrix === null && h.startsWith('§1'))) {
      const tbl = parseTable(sec.lines);
      if (tbl && tbl.headers.some((x) => x.toLowerCase().includes('role'))) {
        roleMatrix = tbl;
      }
    }

    const m = h.match(/^(?:§|P\s*)?(\d+)\s*[—–-]\s*(.*)$/);
    const sectionNum = m ? m[1] : slugify(h);
    const secTitle = m ? m[2].trim() : h;
    const secId = `placement-sec-${sectionNum}`;

    let format = '';
    for (const l of sec.lines) {
      if (l.trim().startsWith('**Format.**')) {
        format = l.trim().replace(/^\*\*Format\.\*\*\s*/, '').trim();
        break;
      }
    }

    const secCheckables = [];
    const elements = parseContentElements(sec.lines, secId, secCheckables);
    allCheckableIds.push(...secCheckables);
    trackCheckables.push(...secCheckables);

    sections.push({
      id: secId,
      sectionNum,
      title: secTitle,
      format,
      elements,
      checkableIds: secCheckables,
    });
  }

  return {
    title,
    subtitle,
    intro,
    roleMatrix,
    sections,
    checkableIds: trackCheckables,
  };
}

// ─────────────────────────────────────────────────────────────
// Parse Part 07: Banks, Templates and Cheatsheets
// ─────────────────────────────────────────────────────────────
function parseCheatSheets(allCheckableIds) {
  const filePath = path.join(dsaDir, 'part-07-banks-cheatsheets.md');
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  const patterns = [];
  const templates = [];
  let complexityTable = null;
  let gotchasTable = null;
  const failureModes = [];
  const csCheckables = [];

  const h2Sections = splitByHeading(lines, '##');

  for (const sec of h2Sections) {
    const h = (sec.heading || '').trim();
    const hLower = h.toLowerCase();

    // 1 — Pattern cards
    if (hLower.includes('pattern cards') || hLower.includes('pattern')) {
      const tbl = parseTable(sec.lines);
      if (tbl) {
        for (const row of tbl.rows) {
          if (row.length >= 5) {
            patterns.push({
              number: parseInt(row[0], 10) || patterns.length + 1,
              name: row[1].replace(/\*\*/g, '').trim(),
              trigger: row[2],
              template: row[3],
              complexity: row[4],
              templateRef: row[5] ? row[5].trim() : undefined,
            });
          }
        }
      }
    } else if (hLower.includes('templates to memorise') || hLower.includes('templates')) {
      // Split by ###
      const subTemplates = splitByHeading(sec.lines, '###');
      for (const st of subTemplates) {
        if (!st.heading) continue;

        const snippets = [];
        const notes = [];
        let inCode = false;
        let currentLang = 'python';
        let currentCodeLines = [];
        let currentLabel = '';

        for (const line of st.lines) {
          const trimmed = line.trim();

          if (trimmed.startsWith('```')) {
            if (inCode) {
              inCode = false;
              snippets.push({
                label: currentLabel || undefined,
                lang: currentLang || 'python',
                code: currentCodeLines.join('\n').trim(),
              });
              currentCodeLines = [];
              currentLabel = '';
            } else {
              inCode = true;
              currentLang = trimmed.slice(3).trim() || 'python';
              currentCodeLines = [];
            }
            continue;
          }

          if (inCode) {
            currentCodeLines.push(line);
          } else {
            if (trimmed.startsWith('**Variant') || trimmed.startsWith('**Shortest variant') || trimmed.startsWith('**Recursive variant')) {
              currentLabel = trimmed.replace(/^\*\*/, '').replace(/\*\*[:\s]*$/, '').trim();
            } else if (trimmed && !trimmed.startsWith('#')) {
              notes.push(trimmed);
            }
          }
        }

        if (inCode && currentCodeLines.length > 0) {
          snippets.push({
            label: currentLabel || undefined,
            lang: currentLang || 'python',
            code: currentCodeLines.join('\n').trim(),
          });
        }

        const primaryCode = snippets
          .map((s) => (s.label ? `# ${s.label}\n${s.code}` : s.code))
          .join('\n\n');

        templates.push({
          id: `template-${slugify(st.heading)}`,
          title: st.heading.trim(),
          lang: snippets[0]?.lang || 'python',
          code: primaryCode,
          snippets,
          notes: notes.join(' ').trim() || undefined,
        });
      }
    } else if (hLower.includes('complexity reference')) {
      const tbl = parseTable(sec.lines);
      if (tbl) complexityTable = tbl;
    } else if (hLower.includes('gotchas')) {
      const tbl = parseTable(sec.lines);
      if (tbl) gotchasTable = tbl;
    } else if (hLower.includes('ten ways') || hLower.includes('failure')) {
      for (const line of sec.lines) {
        const trimmed = line.trim();
        const m = trimmed.match(/^\d+\.\s+\*\*([^*]+)\*\*(.*)$/);
        if (m) {
          failureModes.push(`${m[1]}: ${m[2].replace(/^[\s,;—–-]+/, '').trim()}`);
        } else if (/^\d+\.\s+/.test(trimmed)) {
          failureModes.push(trimmed.replace(/^\d+\.\s+/, '').trim());
        }
      }
    }
  }

  return {
    title: 'Banks, Templates and Cheatsheets',
    subtitle: '37 Pattern Cards · Core Templates · Complexity Reference · Python Gotchas',
    patterns,
    templates,
    complexityTable,
    gotchasTable,
    failureModes,
    checkableIds: csCheckables,
  };
}

// ─────────────────────────────────────────────────────────────
// Master Runner
// ─────────────────────────────────────────────────────────────
function buildDsaRoadmap() {
  console.log('Building DSA Roadmap data...');
  const allCheckableIds = [];

  const readme = parseReadme(allCheckableIds);

  const phaseA = parsePhaseFile('part-01-days-01-24.md', 'A', allCheckableIds);
  const phaseB = parsePhaseFile('part-02-days-25-45.md', 'B', allCheckableIds);
  const phaseC = parsePhaseFile('part-03-days-46-62.md', 'C', allCheckableIds);
  const phaseD = parsePhaseFile('part-04-days-63-82.md', 'D', allCheckableIds);
  const phaseE = parsePhaseFile('part-05-days-83-100.md', 'E', allCheckableIds);

  const phases = [phaseA, phaseB, phaseC, phaseD, phaseE].filter(Boolean);

  const appliedTrack = parseAppliedTrack(allCheckableIds);
  const placementTrack = parsePlacementTrack(allCheckableIds);
  const cheatSheets = parseCheatSheets(allCheckableIds);

  let totalBlocks = 0;
  let totalProblems = 0;
  let totalDrills = 0;
  let totalChecklists = 0;

  for (const p of phases) {
    totalBlocks += p.blocks.length;
    for (const b of p.blocks) {
      totalProblems += b.practiceLadder.length + b.practiceTasks.length;
      totalDrills += b.conceptDrill.length;
      totalChecklists += b.checklist.length;
    }
  }

  // Deduplicate all checkable IDs
  const uniqueCheckables = Array.from(new Set(allCheckableIds));

  const dsaData = {
    meta: {
      title: 'DSA & Interview Engineering — 100 Days',
      subtitle: 'SDE · ML Engineer · Applied Scientist · Recognition & Execution Edition',
      targets: 'SDE (Generalist) · ML Engineer · Applied Scientist',
      totalPhases: phases.length,
      totalBlocks,
      totalCheckables: uniqueCheckables.length,
      totalProblems,
      totalDrills,
      totalPatterns: cheatSheets.patterns.length || 37,
    },
    dailyLoop: readme.dailyLoop,
    tenRules: readme.tenRules,
    masteryLadder: readme.masteryLadder,
    schedule: readme.schedule,
    checkpoints: readme.checkpoints,
    phases,
    appliedTrack,
    placementTrack,
    cheatSheets,
  };

  const outputPath = path.join(rootDir, 'src', 'data', 'dsaRoadmapData.json');
  fs.writeFileSync(outputPath, JSON.stringify(dsaData, null, 2), 'utf8');

  console.log(`DSA Roadmap successfully parsed!`);
  console.log(`- Phases: ${phases.length}`);
  console.log(`- Total Blocks: ${totalBlocks}`);
  console.log(`- Total Checklist Items: ${totalChecklists}`);
  console.log(`- Total Practice Problems: ${totalProblems}`);
  console.log(`- Total Concept Drills: ${totalDrills}`);
  console.log(`- Total Patterns: ${dsaData.meta.totalPatterns}`);
  console.log(`- Total Checkables: ${uniqueCheckables.length}`);
  console.log(`- Saved to: ${outputPath}`);
}

buildDsaRoadmap();
