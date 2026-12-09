import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { useProgressStore, computeCompletion } from '../store/useProgressStore';
import roadmapJson from '../data/roadmapData.json';
import idMigrationJson from '../data/idMigration.json';

describe('ML Engineer & Applied Scientist Roadmap Application', () => {
  beforeEach(() => {
    useProgressStore.getState().resetAll();
  });

  it('parses all 7 phases and 20 level entries (L0-L18 + PyTorch Bridge)', () => {
    expect(roadmapJson.phases.length).toBe(7);
    expect(roadmapJson.levels.length).toBe(20);
    expect(roadmapJson.meta.totalCheckables).toBeGreaterThan(3500);
    expect(roadmapJson.projects.length).toBeGreaterThanOrEqual(25);
  });

  it('renders the main roadmap page with hero, phases, and level nodes', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Nineteen levels from/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Three simple rules/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Software Engineering Fundamentals/i).length
    ).toBeGreaterThan(0);
  });

  it('renders Level 0 detail page and updates Zustand checklist progress when an item is clicked', () => {
    render(
      <MemoryRouter initialEntries={['/level/level-0']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Software Engineering Fundamentals/i })
    ).toBeInTheDocument();

    // Find first checkbox in Level 0
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThan(10);

    const firstCheckbox = checkboxes[0] as HTMLInputElement;
    expect(firstCheckbox.checked).toBe(false);

    fireEvent.click(firstCheckbox);
    expect(firstCheckbox.checked).toBe(true);

    const checkedIds = Object.keys(useProgressStore.getState().checked);
    expect(checkedIds.length).toBe(1);
    const stats = computeCompletion(useProgressStore.getState().checked, checkedIds);
    expect(stats.done).toBe(1);
    expect(stats.pct).toBe(100);
  });

  it('renders the Projects page with Self-Review Checklist and all capstones', () => {
    render(
      <MemoryRouter initialEntries={['/projects']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Interactive Self-Review Checklist/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I measured a trivial baseline first/i)
    ).toBeInTheDocument();
  });

  it('renders the Interview Prep page with question type filters and expandable questions', () => {
    render(
      <MemoryRouter initialEntries={['/interview-prep']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /^Interview Prep$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/What is the difference between a list and a tuple\?/i)
    ).toBeInTheDocument();
  });

  it('validates that every target ID in idMigration.json exists in roadmapData.json and importProgress remaps old keys', () => {
    const validIds = new Set<string>();
    for (const lvl of roadmapJson.levels) {
      for (const id of lvl.checkableIds) validIds.add(id);
      if (lvl.interviewBank) {
        for (const id of lvl.interviewBank.checkableIds) validIds.add(id);
      }
    }
    for (const ph of roadmapJson.phases) {
      for (const id of ph.checkableIds) validIds.add(id);
      for (const app of ph.appendix || []) {
        for (const id of app.checkableIds || []) validIds.add(id);
      }
    }

    const entries = Object.entries(idMigrationJson as Record<string, string>);
    expect(entries.length).toBeGreaterThan(0);
    for (const [, newId] of entries) {
      expect(validIds.has(newId)).toBe(true);
    }

    const [sampleOldId, sampleNewId] = entries[0];
    useProgressStore.getState().importProgress(
      { [sampleOldId]: true },
      { [sampleOldId]: 'saved note' }
    );
    expect(useProgressStore.getState().checked[sampleNewId]).toBe(true);
    expect(useProgressStore.getState().notes[sampleNewId]).toBe('saved note');
  });

  it('includes all upgraded sections, modules, and renumbered capstones while removing 2.6.2-2.6.4 duplicates', () => {
    const sectionCodes = new Set<string>();
    const moduleCodes = new Set<string>();
    const capstoneHeadings = new Set<string>();

    for (const lvl of roadmapJson.levels) {
      for (const sec of lvl.sections) {
        sectionCodes.add(sec.code);
        for (const mod of sec.modules) {
          moduleCodes.add(mod.code);
        }
      }
      if (lvl.capstone?.rawHeading) {
        capstoneHeadings.add(lvl.capstone.rawHeading);
      }
    }

    // New sections exist
    for (const code of ['0.10', '11.11', '11.12', '13.12', '15.11']) {
      expect(sectionCodes.has(code)).toBe(true);
    }

    // Renumbered capstones
    expect(Array.from(capstoneHeadings).some((h) => h.startsWith('0.11'))).toBe(true);
    expect(Array.from(capstoneHeadings).some((h) => h.startsWith('11.13'))).toBe(true);
    expect(Array.from(capstoneHeadings).some((h) => h.startsWith('13.13'))).toBe(true);
    expect(Array.from(capstoneHeadings).some((h) => h.startsWith('15.12'))).toBe(true);

    // New modules exist
    for (const code of ['5.6.4', '5.6.5', '6.1.4', '9.3.4', '9.4.6', '11.7.4']) {
      expect(moduleCodes.has(code)).toBe(true);
    }

    // Deleted duplicate 2.6.2-2.6.4 modules no longer exist
    for (const code of ['2.6.2', '2.6.3', '2.6.4']) {
      expect(moduleCodes.has(code)).toBe(false);
    }
  });
});
