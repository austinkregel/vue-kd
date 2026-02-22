import { describe, it, expect } from 'vitest'
import { useSplitView } from '../../composables/useSplitView'

describe('useSplitView', () => {
  it('creates with default single panel', () => {
    const sv = useSplitView()
    expect(sv.root.value).toBeDefined()
    expect(sv.root.value.tabViewId).toBeDefined()
    expect(sv.root.value.children).toBeUndefined()
  })

  describe('splitPanel', () => {
    it('splits panel to the right', () => {
      const sv = useSplitView()
      const rootId = sv.root.value.id

      const newPanel = sv.splitPanel(rootId, 'right')
      expect(newPanel).not.toBeNull()
      expect(sv.root.value.direction).toBe('horizontal')
      expect(sv.root.value.children).toHaveLength(2)
      expect(sv.root.value.children![0].ratio).toBe(0.5)
      expect(sv.root.value.children![1].ratio).toBe(0.5)
    })

    it('splits panel to the bottom', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'bottom')

      expect(sv.root.value.direction).toBe('vertical')
      expect(sv.root.value.children).toHaveLength(2)
    })

    it('splits panel to the left (new panel first)', () => {
      const sv = useSplitView()
      const originalTabViewId = sv.root.value.tabViewId

      sv.splitPanel(sv.root.value.id, 'left')
      // The existing panel should be second
      expect(sv.root.value.children![1].tabViewId).toBe(originalTabViewId)
    })

    it('returns null for non-existent panel', () => {
      const sv = useSplitView()
      const result = sv.splitPanel('non-existent', 'right')
      expect(result).toBeNull()
    })
  })

  describe('mergePanel', () => {
    it('merges panel back to parent', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'right')

      const childToRemove = sv.root.value.children![1]
      const remainingTabViewId = sv.root.value.children![0].tabViewId

      sv.mergePanel(childToRemove.id)
      expect(sv.root.value.tabViewId).toBe(remainingTabViewId)
      expect(sv.root.value.children).toBeUndefined()
    })
  })

  describe('resizePanel', () => {
    it('resizes panel within clamped range', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'right')

      const firstChild = sv.root.value.children![0]
      sv.resizePanel(firstChild.id, 0.7)

      expect(sv.root.value.children![0].ratio).toBe(0.7)
      expect(sv.root.value.children![1].ratio).toBeCloseTo(0.3)
    })

    it('clamps ratio to 0.1-0.9', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'right')

      const firstChild = sv.root.value.children![0]
      sv.resizePanel(firstChild.id, 0.95)
      expect(sv.root.value.children![0].ratio).toBe(0.9)

      sv.resizePanel(firstChild.id, 0.05)
      expect(sv.root.value.children![0].ratio).toBe(0.1)
    })
  })

  describe('snapshot/restore', () => {
    it('snapshots and restores layout', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'right')

      const snap = sv.snapshot()
      expect(snap.root).toBeDefined()
      expect(snap.timestamp).toBeDefined()

      // Merge then restore
      sv.mergePanel(sv.root.value.children![1].id)
      expect(sv.root.value.children).toBeUndefined()

      sv.restore(snap)
      expect(sv.root.value.children).toHaveLength(2)
    })
  })

  describe('computed panels', () => {
    it('allPanels includes all nodes', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'right')

      expect(sv.allPanels.value.length).toBe(3) // root + 2 children
    })

    it('leafPanels includes only leaf nodes', () => {
      const sv = useSplitView()
      sv.splitPanel(sv.root.value.id, 'right')

      expect(sv.leafPanels.value.length).toBe(2)
      expect(sv.leafPanels.value.every((p) => !p.children)).toBe(true)
    })
  })
})
