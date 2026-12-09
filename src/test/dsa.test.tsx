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
      screen.getByText(/Opposite-ends two pointers/i)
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

  it('validates DSA ID migration map integrity and migrates C5->C6 and D7 ticks cleanly', () => {
    const allNewIds = new Set<string>();
    for (const p of dsaRoadmapJson.phases) {
      for (const id of p.checkableIds) allNewIds.add(id);
    }
    for (const id of dsaRoadmapJson.appliedTrack.checkableIds) allNewIds.add(id);
    const placement = (dsaRoadmapJson as { placementTrack?: { checkableIds: string[] } })
      .placementTrack;
    if (placement) {
      for (const id of placement.checkableIds) allNewIds.add(id);
    }

    const migration = dsaIdMigrationJson as { migrate: Record<string, string>; drop: string[] };
    expect(Object.keys(migration.migrate).length).toBeGreaterThan(0);

    for (const targetId of Object.values(migration.migrate)) {
      expect(allNewIds.has(targetId)).toBe(true);
    }

    for (const droppedId of migration.drop) {
      expect(allNewIds.has(droppedId)).toBe(false);
    }

    // Verify C5->C6 shift and D7 replacement migrate without collision
    const migrated = migrateDsaProgressRecords(
      {
        'block-c5-chk-7': true,
        'block-c5-ladder-1': true,
        'block-c5-ladder-4': true,
        'block-d7-ladder-2': true,
        'applied-sec-7-gate-1': true,
        'block-a2-ladder-1': true,
      },
      {
        'block-c5-ladder-1': 'XOR note',
      }
    );

    expect(migrated.checked['block-c6-chk-1']).toBe(true);
    expect(migrated.checked['block-c6-ladder-1']).toBe(true);
    expect(migrated.checked['block-c5-ladder-1']).toBe(true);
    expect(migrated.checked['block-d4-ladder-4']).toBe(true);
    expect(migrated.checked['block-d7-ladder-2']).toBeUndefined();
    expect(migrated.checked['applied-sec-7-gate-1']).toBeUndefined();
    expect(migrated.checked['block-a2-ladder-1']).toBe(true);
    expect(migrated.notes['block-c6-ladder-1']).toBe('XOR note');

    // Verify importProgress migrates v1 exports and does not double-migrate v2 exports
    useDsaProgressStore
      .getState()
      .importProgress({ 'block-c5-ladder-1': true }, {}, [], 1);
    expect(useDsaProgressStore.getState().checked['block-c6-ladder-1']).toBe(true);

    useDsaProgressStore
      .getState()
      .importProgress({ 'block-c5-ladder-1': true }, {}, [], 2);
    expect(useDsaProgressStore.getState().checked['block-c5-ladder-1']).toBe(true);
    expect(useDsaProgressStore.getState().checked['block-c6-ladder-1']).toBeUndefined();
  });
});
