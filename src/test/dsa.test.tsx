import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import fs from 'node:fs';
import path from 'node:path';
import { AppRoutes } from '../App';
import {
  useDsaProgressStore,
  computeDsaCompletion,
  migrateDsaProgressRecords,
} from '../store/useDsaProgressStore';
import dsaRoadmapJson from '../data/dsaRoadmapData.json';
import dsaIdMigrationJson from '../data/dsaIdMigration.json';
import { DsaRoadmapData } from '../types/dsaRoadmap';

const typedDsaData = dsaRoadmapJson as unknown as DsaRoadmapData;

describe('DSA + Interview Engineering (100 Days) Roadmap Application', () => {
  beforeEach(() => {
    useDsaProgressStore.getState().resetAll();
  });

  it('parses all phases, 32 blocks, 37 patterns, and expanded practice problems', () => {
    expect(dsaRoadmapJson.phases.length).toBe(5);
    expect(dsaRoadmapJson.meta.totalBlocks).toBe(32);
    expect(dsaRoadmapJson.meta.totalPatterns).toBe(37);
    expect(dsaRoadmapJson.meta.totalProblems).toBeGreaterThanOrEqual(360);
    expect(dsaRoadmapJson.meta.totalCheckables).toBeGreaterThan(700);
  });

  it('renders the DSA home page with hero, daily loop, and 10 rules', () => {
    render(
      <MemoryRouter initialEntries={['/dsa']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Recognise patterns in/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /The Daily Loop/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /The 10 Rules That Decide Whether This Works/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/DSA \+ Interview Engineering · 100 Days/i)
    ).toBeInTheDocument();
  });

  it('renders a DSA Block page (Block A2) and toggles practice problem checkboxes', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/block/block-a2']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Arrays and strings/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /Opposite-ends two pointers/i })
    ).toBeInTheDocument();

    // Check concept drills exist
    expect(screen.getByText(/Concept Drill · Active Recall/i)).toBeInTheDocument();

    // Check practice ladder
    expect(screen.getAllByText(/3Sum/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Trapping Rain Water/i).length).toBeGreaterThan(0);

    // Find checkboxes in Block A2
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThan(5);

    const firstCheckbox = checkboxes[0] as HTMLInputElement;
    expect(firstCheckbox.checked).toBe(false);

    fireEvent.click(firstCheckbox);
    expect(firstCheckbox.checked).toBe(true);

    const checkedIds = Object.keys(useDsaProgressStore.getState().checked);
    expect(checkedIds.length).toBe(1);
    const stats = computeDsaCompletion(useDsaProgressStore.getState().checked, checkedIds);
    expect(stats.done).toBe(1);
    expect(stats.pct).toBe(100);
  });

  it('renders the 37 Patterns page with search and 40 memory templates', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/patterns']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /37 Pattern Cards & Master Templates/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Two pointers/i).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Sliding window/i).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Reservoir sampling/i).length
    ).toBeGreaterThan(0);
  });

  it('renders the Applied Scientist Track with scratch ML algorithms and role matrix', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/applied-track']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /The Applied Scientist Track/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Who Needs What — Role Matrix/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/The ML coding round/i)
    ).toBeInTheDocument();
  });

  it('allows switching tracks from the Header dropdown', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    // Header switcher trigger
    const switcherButton = screen.getByLabelText(/Switch between ML and DSA roadmaps/i);
    expect(switcherButton).toBeInTheDocument();

    fireEvent.click(switcherButton);

    // Expect dropdown options to be visible
    expect(screen.getByText(/Switch Active Roadmap Track/i)).toBeInTheDocument();
    expect(screen.getByText(/DSA \+ Interview Engineering/i)).toBeInTheDocument();
  });

  it('renders Checkpoints page with interactive Weakness Ledger and allows logging problems', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/checkpoints']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Checkpoints & Weakness Ledger/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Interactive Weakness Ledger/i)
    ).toBeInTheDocument();

    const logButton = screen.getByRole('button', { name: /Log Failed Problem/i });
    fireEvent.click(logButton);

    expect(screen.getByText(/Log a Problem to Re-Solve/i)).toBeInTheDocument();
  });

  it('renders the Offer & Negotiation Playbook page with calculator, rules, and scripts', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/negotiation']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /The Offer & Negotiation Playbook/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Total Compensation \(TC\) & Offer Comparator/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/The Five Immutable Rules of Tech Negotiation/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Never Name a Number First/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Battle-Tested Scripts \(1-Click Copy\)/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Tech Leveling Equivalency & Compensation Weights/i)
    ).toBeInTheDocument();
  });

  it('renders Block D6 Low-Level Design with authentic non-duplicative LLD systems and 1-click ledger logging', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/block/block-d6']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Low-Level Design \(LLD\) & Object Design/i })
    ).toBeInTheDocument();

    expect(screen.getAllByText(/Design Tic-Tac-Toe \(LC 348\)/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Design In-Memory File System \(LC 588\)/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Design Twitter \(LC 355\)/i).length).toBeGreaterThan(0);

    // Toggle flashcard mode
    const flashcardButton = screen.getByRole('button', { name: /Flashcard Mode/i });
    fireEvent.click(flashcardButton);
    expect(screen.getByText(/Flashcard Drill/i)).toBeInTheDocument();

    // Click + Ledger on a problem row
    const ledgerButtons = screen.getAllByRole('button', { name: /\+ Ledger/i });
    expect(ledgerButtons.length).toBeGreaterThan(0);
    fireEvent.click(ledgerButtons[0]);

    // Check that problem was logged into the Weakness Ledger store
    const ledger = useDsaProgressStore.getState().ledger;
    expect(ledger.length).toBe(1);
    expect(ledger[0].problem).toContain('Design Tic-Tac-Toe');
  });

  it('renders the dedicated SQL Patterns and Interview Playbook page', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/sql']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /The SQL Patterns & Interview Playbook/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/SQL Query Logical Execution Order/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/The 10 Canonical SQL Patterns/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/The 7 Deadly SQL Interview Traps/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Practice Set · 10 Queries/i)
    ).toBeInTheDocument();
  });

  it('renders the dedicated Cheatsheets and Interview Gotchas page', async () => {
    render(
      <MemoryRouter initialEntries={['/dsa/cheatsheets']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('heading', { name: /Complexity & Interview Cheatsheets/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Input Constraints dictate Target Complexity/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Data Structure Operations Complexity Reference/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/12 Python Gotchas at Interview Speed/i)
    ).toBeInTheDocument();
  });

  it('renders target time and maximum time columns for practice ladder problems', async () => {
    render(
      <MemoryRouter initialEntries={['/dsa/block/block-a2']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(await screen.findByRole('columnheader', { name: /Target time/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Maximum time/i })).toBeInTheDocument();
    expect(screen.getAllByText('35 min').length).toBeGreaterThan(0);
    expect(screen.getAllByText('50 min').length).toBeGreaterThan(0);
  });

  it('renders the dedicated CS Fundamentals and Systems Playbook page', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/cs-fundamentals']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /CS Fundamentals & Systems Playbook/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Process vs. Thread/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Deadlock: The 4 Coffman Conditions & Prevention/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/ACID Demystified & Recovery Mechanisms/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/The 4 Isolation Levels & Concurrency Anomalies/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/TCP vs. UDP: Transport Fundamentals & Handshakes/i)
    ).toBeInTheDocument();

    // Expanded Part 06 §7.4 OOP and §7.5 SDE SQL render live
    expect(
      screen.getAllByText(/7.4 Object-oriented programming/i).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/7.5 SQL for SDE rounds/i).length
    ).toBeGreaterThan(0);
  });

  it('parses Phase D from markdown with >= 6 drills and >= 10 ladder problems per block and no synthetic Phase D in parser', () => {
    const phaseD = dsaRoadmapJson.phases.find((p) => p.code === 'D');
    expect(phaseD).toBeDefined();
    expect(phaseD!.blocks.map((b) => b.id)).toEqual([
      'block-d1',
      'block-d2',
      'block-d3',
      'block-d4',
      'block-d5',
      'block-d6',
      'block-d7',
    ]);
    for (const block of phaseD!.blocks) {
      expect(block.conceptDrill.length).toBeGreaterThanOrEqual(6);
      expect(block.practiceLadder.length).toBeGreaterThanOrEqual(10);
    }

    const parserSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'scripts', 'parse-dsa-roadmap.mjs'),
      'utf8'
    );
    expect(parserSrc).not.toContain('create' + 'SyntheticPhaseD');
  });

  it('includes >= 3 interviewProbes on every block A2-D7 including C6 and renders them on DsaBlockPage', () => {
    const targetBlocks = typedDsaData.phases
      .filter((p) => ['A', 'B', 'C', 'D'].includes(p.code))
      .flatMap((p) => p.blocks)
      .filter((b) => b.code !== 'A1');

    expect(targetBlocks.some((b) => b.code === 'C6')).toBe(true);
    for (const b of targetBlocks) {
      expect(b.interviewProbes?.length).toBeGreaterThanOrEqual(3);
    }

    render(
      <MemoryRouter initialEntries={['/dsa/block/block-c6']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('heading', { name: /Bit manipulation, number theory, and randomisation/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /What Interviewers Probe/i })
    ).toBeInTheDocument();
  });

  it('parses placementTrack sections §1-§7 and renders the Placement Track page', () => {
    const placement = (dsaRoadmapJson as { placementTrack?: { sections: { sectionNum: string }[] } })
      .placementTrack;
    expect(placement).toBeDefined();
    expect(placement!.sections.map((s) => s.sectionNum)).toEqual([
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
    ]);

    render(
      <MemoryRouter initialEntries={['/dsa/placement-track']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('heading', { name: /The Placement Track/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Online assessments \(OA\)/i).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/HLD primer \(fresher level\)/i).length
    ).toBeGreaterThan(0);
  });

  it('parses the 18-row week-by-week schedule and checkpoint days 24, 45, 62, 82, 100', () => {
    expect(dsaRoadmapJson.schedule.length).toBe(18);
    expect(dsaRoadmapJson.checkpoints.map((c) => c.day)).toEqual([24, 45, 62, 82, 100]);
  });

  it('validates DSA ID migration map integrity and migrates v1 and v2 states cleanly to v3', () => {
    const allNewIds = new Set<string>();
    for (const p of typedDsaData.phases) {
      for (const id of p.checkableIds) allNewIds.add(id);
    }
    for (const id of typedDsaData.appliedTrack.checkableIds) allNewIds.add(id);
    if (typedDsaData.placementTrack) {
      for (const id of typedDsaData.placementTrack.checkableIds) allNewIds.add(id);
    }

    const migration = dsaIdMigrationJson as {
      migrate: Record<string, string>;
      drop: string[];
      iter2?: { migrate: Record<string, string>; keep?: string[]; drop: string[] };
    };
    expect(Object.keys(migration.migrate).length).toBeGreaterThan(0);

    // Every value in dsaIdMigration.json -> migrate exists as a checkable ID in the new data
    for (const targetId of Object.values(migration.migrate)) {
      expect(allNewIds.has(targetId)).toBe(true);
    }
    if (migration.iter2) {
      for (const targetId of Object.values(migration.iter2.migrate)) {
        expect(allNewIds.has(targetId)).toBe(true);
      }
    }

    // Every target in scripts/checklist-remap.json exists in the new data
    const remapPath = path.resolve(process.cwd(), 'scripts', 'checklist-remap.json');
    const checklistRemap = JSON.parse(fs.readFileSync(remapPath, 'utf8')) as Record<
      string,
      Record<string, number>
    >;
    for (const [blockId, posMap] of Object.entries(checklistRemap)) {
      for (const newPos of Object.values(posMap)) {
        expect(allNewIds.has(`${blockId}-chk-${newPos}`)).toBe(true);
      }
    }

    // Fake persisted v1 state -> v3 (composed C5->C6 + checklist restructure + no position clash leak)
    const v1Migrated = migrateDsaProgressRecords(
      {
        'block-a4-chk-1': true, // -> block-a4-chk-4 (variable window for longest)
        'block-a4-chk-4': true, // dropped (moved to ladder cue); must not leak on its own
        'block-b1-chk-7': true, // dropped (moved to ladder cue); new #7 has NO mapping -> must stay unset!
        'block-c5-chk-1': true, // -> block-c5-chk-9 (exchange argument)
        'block-c5-chk-4': true, // dropped (moved to ladder cue); new #4 is mapped from old #3, not #4
        'block-c5-chk-7': true, // v1 -> c6-chk-1 -> v3 c6-chk-11 (XOR cancels pairs)
        'block-c5-ladder-1': true,
        'block-c5-ladder-4': true,
        'block-d7-ladder-2': true,
        'applied-sec-7-gate-1': true,
        'block-a2-ladder-1': true,
      },
      {
        'block-c5-ladder-1': 'XOR note',
      },
      1
    );

    expect(v1Migrated.checked['block-a4-chk-4']).toBe(true);
    expect(v1Migrated.checked['block-a4-chk-1']).toBeUndefined();
    expect(v1Migrated.checked['block-b1-chk-7']).toBeUndefined();
    expect(v1Migrated.checked['block-c5-chk-9']).toBe(true);
    expect(v1Migrated.checked['block-c5-chk-1']).toBeUndefined();
    expect(v1Migrated.checked['block-c5-chk-4']).toBeUndefined();
    expect(v1Migrated.checked['block-c6-chk-11']).toBe(true);
    expect(v1Migrated.checked['block-c6-chk-1']).toBeUndefined();
    expect(v1Migrated.checked['block-c6-ladder-1']).toBe(true);
    expect(v1Migrated.checked['block-c5-ladder-1']).toBe(true);
    expect(v1Migrated.checked['block-d4-ladder-4']).toBe(true);
    expect(v1Migrated.checked['block-d7-ladder-2']).toBeUndefined();
    expect(v1Migrated.checked['applied-sec-7-gate-1']).toBeUndefined();
    expect(v1Migrated.checked['block-a2-ladder-1']).toBe(true);
    expect(v1Migrated.notes['block-c6-ladder-1']).toBe('XOR note');

    // Position clash check in isolation: ticking ONLY dropped old #4 in A4 must NOT tick new #4
    const clashCheck = migrateDsaProgressRecords(
      { 'block-a4-chk-4': true, 'block-b1-chk-7': true, 'block-c5-chk-4': true },
      {},
      2
    );
    expect(clashCheck.checked['block-a4-chk-4']).toBeUndefined();
    expect(clashCheck.checked['block-b1-chk-7']).toBeUndefined();
    expect(clashCheck.checked['block-c5-chk-4']).toBeUndefined();
    expect(Object.keys(clashCheck.checked)).toEqual([]);

    // Fake persisted v2 state -> v3 (runs iter2 only, preserves v2 ladder IDs & remaps checklists)
    const v2Migrated = migrateDsaProgressRecords(
      {
        'block-a4-chk-1': true,
        'block-a4-chk-2': true,
        'block-a4-chk-7': true,
        'block-c5-chk-1': true,
        'block-c5-chk-6': true,
        'block-c6-chk-4': true, // unchanged position 4 -> 4
        'block-d1-chk-6': true, // Iter1 item (LIS) -> new #9
        'block-c5-ladder-1': true, // v2 C5 ladder #1 stays C5 ladder #1
      },
      {},
      2
    );

    expect(v2Migrated.checked['block-a4-chk-4']).toBe(true);
    expect(v2Migrated.checked['block-a4-chk-5']).toBe(true);
    expect(v2Migrated.checked['block-a4-chk-13']).toBe(true);
    expect(v2Migrated.checked['block-a4-chk-1']).toBeUndefined();
    expect(v2Migrated.checked['block-c5-chk-9']).toBe(true);
    expect(v2Migrated.checked['block-c5-chk-5']).toBe(true);
    expect(v2Migrated.checked['block-c6-chk-4']).toBe(true);
    expect(v2Migrated.checked['block-d1-chk-9']).toBe(true);
    expect(v2Migrated.checked['block-c5-ladder-1']).toBe(true);
    expect(v2Migrated.checked['block-c6-ladder-1']).toBeUndefined();

    // Verify importProgress migrates v1 & v2 exports and does not double-migrate v3 exports
    useDsaProgressStore
      .getState()
      .importProgress({ 'block-c5-ladder-1': true, 'block-a4-chk-1': true }, {}, [], 1);
    expect(useDsaProgressStore.getState().checked['block-c6-ladder-1']).toBe(true);
    expect(useDsaProgressStore.getState().checked['block-a4-chk-4']).toBe(true);

    useDsaProgressStore
      .getState()
      .importProgress({ 'block-c5-ladder-1': true, 'block-a4-chk-1': true }, {}, [], 2);
    expect(useDsaProgressStore.getState().checked['block-c5-ladder-1']).toBe(true);
    expect(useDsaProgressStore.getState().checked['block-c6-ladder-1']).toBeUndefined();
    expect(useDsaProgressStore.getState().checked['block-a4-chk-4']).toBe(true);

    useDsaProgressStore
      .getState()
      .importProgress({ 'block-a4-chk-1': true }, {}, [], 3);
    expect(useDsaProgressStore.getState().checked['block-a4-chk-1']).toBe(true);
    expect(useDsaProgressStore.getState().checked['block-a4-chk-4']).toBeUndefined();
  });

  it('enforces the 6-group checklist skeleton across all blocks A1-D7 including C6', () => {
    const SKELETON_ORDER = ['Concept', 'Operations', 'Templates', 'Variants', 'Pitfalls', 'Proof'];
    const blocksAtoD = typedDsaData.phases
      .filter((p) => ['A', 'B', 'C', 'D'].includes(p.code))
      .flatMap((p) => p.blocks);

    expect(blocksAtoD.length).toBe(28);
    expect(blocksAtoD.some((b) => b.code === 'C6')).toBe(true);

    for (const block of blocksAtoD) {
      expect(block.checklist.length).toBeGreaterThanOrEqual(10);
      expect(block.checklist.length).toBeLessThanOrEqual(16);

      const seenGroups = new Set<string>();
      let prevOrderIndex = -1;

      for (const item of block.checklist) {
        expect(item.group).toBeDefined();
        expect(item.group).not.toBe('Other');
        const idx = SKELETON_ORDER.indexOf(item.group!);
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeGreaterThanOrEqual(prevOrderIndex);
        prevOrderIndex = idx;
        seenGroups.add(item.group!);

        expect(item.text).not.toContain('(was #');
        expect(item.text).not.toContain('(new)');
      }

      for (const group of SKELETON_ORDER) {
        expect(seenGroups.has(group)).toBe(true);
      }
    }
  });

  it('preserves moved problem-specific tips in matching ladder cues or Variants checklist items', () => {
    const blockByCode = new Map(
      typedDsaData.phases.flatMap((p) => p.blocks).map((b) => [b.code, b])
    );

    const expectedInLadderCues: [string, string][] = [
      ['A4', 'formed == required'],
      ['A7', 'a+b'],
      ['A8', 'subtractive pairs'],
      ['B1', 'old→new'],
      ['B2', 'sentinel 0'],
      ['B7', 'close > open'],
      ['C1', 'skip equal failures'],
      ['C2', 'old→new'],
      ['C3', 'group by root'],
      ['C5', 'restart'],
    ];

    for (const [code, phrase] of expectedInLadderCues) {
      const block = blockByCode.get(code)!;
      const allCues = block.practiceLadder.map((p) => p.cue || '').join(' | ').toLowerCase();
      expect(allCues).toContain(phrase.toLowerCase());
    }

    // Problems not in their block's ladder are kept as general Variants items
    const expectedInVariants: [string, string][] = [
      ['A8', 'len#'],
      ['B2', 'leading zeros'],
      ['B2', 'two stacks'],
      ['B4', 'longest course'],
      ['C1', '0–255'],
    ];

    for (const [code, phrase] of expectedInVariants) {
      const block = blockByCode.get(code)!;
      const variantsText = block.checklist
        .filter((c) => c.group === 'Variants')
        .map((c) => c.text)
        .join(' | ')
        .toLowerCase();
      expect(variantsText).toContain(phrase.toLowerCase());
    }
  });

  it('renders the six checklist group headings and captions on DsaBlockPage for block A4', () => {
    render(
      <MemoryRouter initialEntries={['/dsa/block/block-a4']}>
        <AppRoutes />
      </MemoryRouter>
    );

    for (const groupName of ['Concept', 'Operations', 'Templates', 'Variants', 'Pitfalls', 'Proof']) {
      expect(
        screen.getByRole('heading', { level: 3, name: new RegExp(`^${groupName}$`) })
      ).toBeInTheDocument();
    }

    expect(screen.getByText('What is this, really?')).toBeInTheDocument();
    expect(screen.getByText('What does it cost, and when do I pick it?')).toBeInTheDocument();
    expect(screen.getByText('What do I type without thinking?')).toBeInTheDocument();
    expect(screen.getByText('How do I recognise it?')).toBeInTheDocument();
    expect(screen.getByText('What will break my code?')).toBeInTheDocument();
    expect(screen.getByText('Why does it work, and how fast?')).toBeInTheDocument();
  });

  it('guards practice ladder labels (LeetCode or Striver only, no GFG/InterviewBit) and keeps Striver 180 badges', () => {
    const exemptPrefixRe = /^(LLD|HLD|Mock|Simulated|Day )/;
    const allowedSourceRe = /(\(.*LC \d+.*\))|(\(Striver.*\))/;
    let striverLabelCount = 0;

    for (const phase of typedDsaData.phases) {
      for (const block of phase.blocks) {
        for (const row of block.practiceLadder) {
          expect(row.problem).not.toMatch(/GFG|InterviewBit/);
          expect(row.problem).not.toMatch(/\bLC \d+\s+Var\b/i);

          if (!exemptPrefixRe.test(row.problem)) {
            expect(row.problem).toMatch(allowedSourceRe);
          }

          if (/\(Striver/.test(row.problem)) {
            striverLabelCount++;
            expect(row.striver180).toBe(true);
          }
        }
      }
    }

    expect(striverLabelCount).toBe(28);
  });

  it('keeps ticks on label-only ladder changes such as Matrix Median (InterviewBit / GFG) -> Matrix Median (Striver)', async () => {
    // @ts-expect-error untyped ESM script
    const migrationMod = await import('../../scripts/build-dsa-id-migration.mjs');
    const { buildTextBasedMigration } = migrationMod as {
      buildTextBasedMigration: (
        before: unknown,
        after: unknown
      ) => { migrate: Record<string, string>; drop: string[]; unchanged: number };
    };

    const fakeBefore = {
      phases: [
        {
          id: 'phase-a',
          blocks: [
            {
              id: 'block-a6',
              checklist: [],
              practiceLadder: [
                { id: 'block-a6-ladder-12', problem: 'Matrix Median (InterviewBit / GFG)' },
                { id: 'block-a6-ladder-99', problem: 'Old Unrelated Problem (GFG)' },
              ],
              practiceTasks: [],
              gate: null,
            },
          ],
        },
      ],
    };
    const fakeAfter = {
      phases: [
        {
          id: 'phase-a',
          blocks: [
            {
              id: 'block-a6',
              checklist: [],
              practiceLadder: [
                { id: 'block-a6-ladder-12', problem: 'Matrix Median (Striver)' },
                { id: 'block-a6-ladder-99', problem: 'Completely Different Replacement (LC 999)' },
              ],
              practiceTasks: [],
              gate: null,
            },
          ],
        },
      ],
    };

    const diff = buildTextBasedMigration(fakeBefore, fakeAfter);
    expect(diff.unchanged).toBe(1);
    expect(diff.drop).not.toContain('block-a6-ladder-12');
    expect(diff.drop).toContain('block-a6-ladder-99');

    // Also verify against the real v1/v2 -> v3 store migration for Matrix Median (block-a6-ladder-12)
    const blockA6 = typedDsaData.phases
      .flatMap((p) => p.blocks)
      .find((b) => b.id === 'block-a6')!;
    const matrixMedianRow = blockA6.practiceLadder.find((p) =>
      p.problem.startsWith('Matrix Median')
    )!;
    expect(matrixMedianRow.id).toBe('block-a6-ladder-12');
    expect(matrixMedianRow.problem).toBe('Matrix Median (Striver)');

    const fromV1 = migrateDsaProgressRecords({ 'block-a6-ladder-12': true }, {}, 1);
    const fromV2 = migrateDsaProgressRecords({ 'block-a6-ladder-12': true }, {}, 2);
    expect(fromV1.checked['block-a6-ladder-12']).toBe(true);
    expect(fromV2.checked['block-a6-ladder-12']).toBe(true);
  });
});
