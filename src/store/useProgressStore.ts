import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import idMigrationJson from '../data/idMigration.json';

const ID_MIGRATION: Record<string, string> = idMigrationJson;

export function migrateProgressRecords(
  checked: Record<string, boolean> = {},
  notes: Record<string, string> = {}
): { checked: Record<string, boolean>; notes: Record<string, string> } {
  const nextChecked: Record<string, boolean> = {};
  for (const [id, val] of Object.entries(checked)) {
    if (!val) continue;
    const mappedId = ID_MIGRATION[id] ?? id;
    nextChecked[mappedId] = true;
  }

  const nextNotes: Record<string, string> = {};
  for (const [id, note] of Object.entries(notes)) {
    const mappedId = ID_MIGRATION[id] ?? id;
    if (!nextNotes[mappedId] || id === mappedId) {
      nextNotes[mappedId] = note;
    }
  }

  return { checked: nextChecked, notes: nextNotes };
}

interface ProgressState {
  checked: Record<string, boolean>;
  notes: Record<string, string>;
  searchQuery: string;
  filterStatus: 'all' | 'todo' | 'done';
  selectedRole: string;
  toggleItem: (id: string) => void;
  setBatch: (ids: string[], value: boolean) => void;
  setNote: (id: string, note: string) => void;
  setSearchQuery: (q: string) => void;
  setFilterStatus: (status: 'all' | 'todo' | 'done') => void;
  setSelectedRole: (role: string) => void;
  resetAll: () => void;
  importProgress: (checked: Record<string, boolean>, notes?: Record<string, string>) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      checked: {},
      notes: {},
      searchQuery: '',
      filterStatus: 'all',
      selectedRole: 'General ML Engineer',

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

      resetAll: () => set({ checked: {}, notes: {} }),

      importProgress: (checked, notes = {}) => {
        const migrated = migrateProgressRecords(checked, notes);
        set({ checked: migrated.checked, notes: migrated.notes });
      },
    }),
    {
      name: 'ml-roadmap-progress-v1',
      version: 2,
      migrate: (persistedState, version) => {
        const state = (persistedState || {}) as Partial<
          Pick<ProgressState, 'checked' | 'notes' | 'selectedRole'>
        >;
        const base = {
          checked: state.checked ?? {},
          notes: state.notes ?? {},
          selectedRole: state.selectedRole ?? 'General ML Engineer',
        };
        if (version < 2) {
          const migrated = migrateProgressRecords(base.checked, base.notes);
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
      }),
    }
  )
);

export function computeCompletion(checked: Record<string, boolean>, ids: string[]) {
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
