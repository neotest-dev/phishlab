import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PresenterUiStore {
  notesVisible: boolean
  toggleNotes: () => void
}

/** Local-only UI preferences. Intentionally NOT synced between tabs: each presenter chooses their own view. */
export const usePresenterUi = create<PresenterUiStore>()(persist((set) => ({
  notesVisible: true,
  toggleNotes: () => set((current) => ({ notesVisible: !current.notesVisible })),
}), { name: 'phishlab-presenter-ui', version: 1 }))
