import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import dsaIdMigrationJson from '../data/dsaIdMigration.json';

interface DsaMigrationStep {
  migrate: Record<string, string>;
  keep?: string[];
  drop: string[];
}

interface DsaIdMigrationData {
  migrate: Record<string, string>;
  drop: string[];
  iter1?: DsaMigrationStep;
  iter2?: DsaMigrationStep;
}

const DSA_MIGRATION = dsaIdMigrationJson as DsaIdMigrationData;
const ITER1_STEP: DsaMigrationStep = DSA_MIGRATION.iter1 ?? {
  migrate: DSA_MIGRATION.migrate || {},
  drop: DSA_MIGRATION.drop || [],
};
const ITER2_STEP: DsaMigrationStep = DSA_MIGRATION.iter2 ?? {
  migrate: {},
  keep: [],
  drop: [],
};

const BLOCK_CHECKLIST_ID_RE = /^block-[a-d]\d+-chk-\d+$/;

function applyMigrationStep(
  checked: Record<string, boolean>,
  notes: Record<string, string>,
  step: DsaMigrationStep,
  strictBlockChecklists = false
): { checked: Record<string, boolean>; notes: Record<string, string> } {
  const dropSet = new Set<string>(step.drop || []);
  const keepSet = new Set<string>(step.keep || []);
  const migrateMap = step.migrate || {};

  // Build fresh maps: every old block checklist key is cleared first, and only
  // explicitly mapped or explicitly kept IDs are written. This guarantees a dropped
  // old position k can never carry its tick onto a new item sitting at position k.
  const nextChecked: Record<string, boolean> = {};
  for (const [id, val] of Object.entries(checked)) {
    if (!val) continue;
    if (dropSet.has(id)) continue;
    if (strictBlockChecklists && BLOCK_CHECKLIST_ID_RE.test(id)) {
      if (id in migrateMap) {
        nextChecked[migrateMap[id]] = true;
      } else if (keepSet.has(id)) {
        nextChecked[id] = true;
      }
      continue;
    }
    const mappedId = migrateMap[id] ?? id;
    nextChecked[mappedId] = true;
  }

  const nextNotes: Record<string, string> = {};
  for (const [id, note] of Object.entries(notes)) {
    if (dropSet.has(id)) continue;
    if (strictBlockChecklists && BLOCK_CHECKLIST_ID_RE.test(id)) {
      if (id in migrateMap) {
        const target = migrateMap[id];
        if (!nextNotes[target]) nextNotes[target] = note;
      } else if (keepSet.has(id)) {
        nextNotes[id] = note;
      }
      continue;
    }
    const mappedId = migrateMap[id] ?? id;
    if (!nextNotes[mappedId] || id === mappedId) {
      nextNotes[mappedId] = note;
    }
  }

  return { checked: nextChecked, notes: nextNotes };
}

export function migrateDsaProgressRecords(
  checked: Record<string, boolean> = {},
  notes: Record<string, string> = {},
  fromVersion = 1
): { checked: Record<string, boolean>; notes: Record<string, string> } {
  let currentChecked = checked;
  let currentNotes = notes;

  if (fromVersion < 2) {
    const res = applyMigrationStep(currentChecked, currentNotes, ITER1_STEP);
    currentChecked = res.checked;
    currentNotes = res.notes;
  }

  if (fromVersion < 3) {
    const res = applyMigrationStep(currentChecked, currentNotes, ITER2_STEP, true);
    currentChecked = res.checked;
    currentNotes = res.notes;
  }

  return { checked: currentChecked, notes: currentNotes };
}

export interface WeaknessLedgerEntry {
  id: string;
  date: string;
  problem: string;
  pattern: string;
  whatBroke: string;
  firstResolveDate?: string;
  secondResolveDate?: string;
  thirdResolveDate?: string;
  status: 'open' | 'closed';
}

interface DsaProgressState {
  checked: Record<string, boolean>;
  notes: Record<string, string>;
  searchQuery: string;
  filterStatus: 'all' | 'todo' | 'done';
  selectedRole: string; // 'SDE' | 'ML Engineer' | 'Applied Scientist'
  ledger: WeaknessLedgerEntry[];

  toggleItem: (id: string) => void;
  setBatch: (ids: string[], value: boolean) => void;
  setNote: (id: string, note: string) => void;
  setSearchQuery: (q: string) => void;
  setFilterStatus: (status: 'all' | 'todo' | 'done') => void;
  setSelectedRole: (role: string) => void;
  resetAll: () => void;
  importProgress: (
    checked: Record<string, boolean>,
    notes?: Record<string, string>,
    ledger?: WeaknessLedgerEntry[],
    version?: number
  ) => void;

  addLedgerEntry: (entry: Omit<WeaknessLedgerEntry, 'id'>) => void;
  toggleLedgerStatus: (id: string) => void;
  deleteLedgerEntry: (id: string) => void;
}

export const useDsaProgressStore = create<DsaProgressState>()(
  persist(
    (set) => ({
      checked: {},
      notes: {},
      searchQuery: '',
      filterStatus: 'all',
      selectedRole: 'Applied Scientist',
      ledger: [],

      toggleItem: (id: string) =>
        set((state) => {
          const next = { ...state.checked };
          if (next[id]) {
            delete next[id];
          } else {
            next[id] = true;
          }
          return { checked: next };
        }),

      setBatch: (ids: string[], value: boolean) =>
        set((state) => {
          const next = { ...state.checked };
          for (const id of ids) {
            if (value) {
              next[id] = true;
            } else {
              delete next[id];
            }
          }
          return { checked: next };
        }),

      setNote: (id: string, note: string) =>
        set((state) => ({
          notes: { ...state.notes, [id]: note },
        })),

      setSearchQuery: (searchQuery: string) => set({ searchQuery }),

      setFilterStatus: (filterStatus: 'all' | 'todo' | 'done') => set({ filterStatus }),

      setSelectedRole: (selectedRole: string) => set({ selectedRole }),

      resetAll: () => set({ checked: {}, notes: {}, ledger: [] }),

      importProgress: (checked, notes = {}, ledger = [], version = 1) => {
        if (version < 3) {
          const migrated = migrateDsaProgressRecords(checked, notes, version);
          set({ checked: migrated.checked, notes: migrated.notes, ledger });
        } else {
          set({ checked, notes, ledger });
        }
      },

      addLedgerEntry: (entry) =>
        set((state) => ({
          ledger: [
            {
              ...entry,
              id: `ledger-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            },
            ...state.ledger,
          ],
        })),

      toggleLedgerStatus: (id) =>
        set((state) => ({
          ledger: state.ledger.map((item) =>
            item.id === id
              ? { ...item, status: item.status === 'open' ? 'closed' : 'open' }
              : item
          ),
        })),

      deleteLedgerEntry: (id) =>
        set((state) => ({
          ledger: state.ledger.filter((item) => item.id !== id),
        })),
    }),
    {
      name: 'dsa-roadmap-progress-v1',
      version: 3,
      migrate: (persistedState, version) => {
        const state = (persistedState || {}) as Partial<
          Pick<DsaProgressState, 'checked' | 'notes' | 'selectedRole' | 'ledger'>
        >;
        const base = {
          checked: state.checked ?? {},
          notes: state.notes ?? {},
          selectedRole: state.selectedRole ?? 'Applied Scientist',
          ledger: state.ledger ?? [],
        };
        if (version < 3) {
          const migrated = migrateDsaProgressRecords(base.checked, base.notes, version);
          return {
            ...base,
            checked: migrated.checked,
            notes: migrated.notes,
          };
        }
        return base;
      },
      partialize: (state) => ({
        checked: state.checked,
        notes: state.notes,
        selectedRole: state.selectedRole,
        ledger: state.ledger,
      }),
    }
  )
);

export function computeDsaCompletion(checked: Record<string, boolean>, ids: string[]) {
  if (!ids || ids.length === 0) {
    return { done: 0, total: 0, pct: 0 };
  }
  let done = 0;
  for (let i = 0; i < ids.length; i++) {
    if (checked[ids[i]]) done++;
  }
  return {
    done,
    total: ids.length,
    pct: Math.round((done / ids.length) * 100),
  };
}
