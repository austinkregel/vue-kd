import { describe, it, expect, vi } from 'vitest'
import { useTabView } from '../../composables/useTabView'
import type { TabPaneOptions } from '../../types/tab'

function createPane(title: string, overrides?: Partial<TabPaneOptions>): TabPaneOptions {
  return { title, ...overrides }
}

describe('useTabView', () => {
  it('exists', () => {
    expect(useTabView).toBeDefined()
    expect(typeof useTabView).toBe('function')
  })

  describe('constructor', () => {
    it('creates with default options', () => {
      const tv = useTabView()
      expect(tv.panes.value).toEqual([])
      expect(tv.handles.value).toEqual([])
      expect(tv.activePaneId.value).toBeNull()
      expect(tv.handleContainerHidden.value).toBe(false)
      expect(tv.handleCloseIconsHidden.value).toBe(false)
    })

    it('respects hideHandleContainer option', () => {
      const tv = useTabView({ hideHandleContainer: true })
      expect(tv.handleContainerHidden.value).toBe(true)
    })

    it('respects hideHandleCloseIcons option', () => {
      const tv = useTabView({ hideHandleCloseIcons: true })
      expect(tv.handleCloseIconsHidden.value).toBe(true)
    })

    it('initializes with paneData', () => {
      const tv = useTabView({
        paneData: [
          createPane('Tab 1'),
          createPane('Tab 2'),
        ],
      })
      expect(tv.panes.value).toHaveLength(2)
      expect(tv.panes.value[0].title).toBe('Tab 1')
      expect(tv.panes.value[1].title).toBe('Tab 2')
    })
  })

  describe('addPane', () => {
    it('adds a pane and creates a handle', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('New Tab'))

      expect(tv.panes.value).toHaveLength(1)
      expect(tv.handles.value).toHaveLength(1)
      expect(pane.title).toBe('New Tab')
      expect(pane.id).toBeDefined()
    })

    it('activates the first pane automatically', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab 1'))

      expect(pane.isActive).toBe(true)
      expect(tv.activePaneId.value).toBe(pane.id)
    })

    it('activates new pane by default', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      const pane2 = tv.addPane(createPane('Tab 2'))

      expect(pane2.isActive).toBe(true)
      expect(tv.activePaneId.value).toBe(pane2.id)
    })

    it('does not activate new pane when activate is false', () => {
      const tv = useTabView()
      const pane1 = tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'), false)

      expect(tv.activePaneId.value).toBe(pane1.id)
    })

    it('emits PaneAdded event', () => {
      const tv = useTabView()
      const callback = vi.fn()
      tv.on('PaneAdded', callback)

      tv.addPane(createPane('Tab'))

      expect(callback).toHaveBeenCalledTimes(1)
      expect(callback).toHaveBeenCalledWith(expect.objectContaining({ title: 'Tab' }))
    })

    it('triggers resizeTabHandles when option enabled', () => {
      const tv = useTabView({ resizeTabHandles: true })
      tv.setContainerWidth(500)
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      // Both handles should have widths set
      expect(tv.handleWidths.value.size).toBe(2)
    })

    it('sets closable to true by default', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))
      expect(pane.closable).toBe(true)
    })

    it('respects closable option', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab', { closable: false }))
      expect(pane.closable).toBe(false)
    })
  })

  describe('removePaneByName', () => {
    it('removes pane by name', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      const removed = tv.removePaneByName('Tab 1')

      expect(removed).not.toBeNull()
      expect(removed!.title).toBe('Tab 1')
      expect(tv.panes.value).toHaveLength(1)
      expect(tv.panes.value[0].title).toBe('Tab 2')
    })

    it('returns null for non-existent name', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))

      const removed = tv.removePaneByName('Non-existent')
      expect(removed).toBeNull()
    })
  })

  describe('getActivePaneIndex', () => {
    it('returns -1 when no panes', () => {
      const tv = useTabView()
      expect(tv.getActivePaneIndex()).toBe(-1)
    })

    it('returns correct index', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      tv.showPaneByIndex(1)
      expect(tv.getActivePaneIndex()).toBe(1)
    })

    it('returns 0 for single pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      expect(tv.getActivePaneIndex()).toBe(0)
    })
  })

  describe('showPaneByIndex', () => {
    it('shows pane at given index', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      tv.showPaneByIndex(0)
      expect(tv.panes.value[0].isActive).toBe(true)
      expect(tv.panes.value[2].isActive).toBe(false)
    })

    it('emits PaneDidShow event', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      const callback = vi.fn()
      tv.on('PaneDidShow', callback)

      tv.showPaneByIndex(0)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(callback).toHaveBeenCalledWith(expect.objectContaining({ title: 'Tab 1' }))
    })

    it('does nothing for out of range index', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))

      tv.showPaneByIndex(5)
      // Should still be on tab 1
      expect(tv.getActivePaneIndex()).toBe(0)
    })
  })

  describe('showPaneByName', () => {
    it('shows pane by name', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      tv.showPaneByName('Tab 1')
      expect(tv.activePane.value?.title).toBe('Tab 1')
    })

    it('does nothing for non-existent name', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab 1'))

      tv.showPaneByName('Non-existent')
      expect(tv.activePaneId.value).toBe(pane.id)
    })
  })

  describe('removePane', () => {
    it('removes pane by id', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      tv.removePane(pane.id)
      expect(tv.panes.value).toHaveLength(1)
    })

    it('activates previous pane after removing active pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      const pane3 = tv.addPane(createPane('Tab 3'))

      tv.removePane(pane3.id)
      expect(tv.activePane.value?.title).toBe('Tab 2')
    })

    it('activates first pane when removing first active pane', () => {
      const tv = useTabView()
      const pane1 = tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      tv.showPaneByIndex(0)
      tv.removePane(pane1.id)
      expect(tv.activePane.value?.title).toBe('Tab 2')
    })

    it('emits PaneRemoved event', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      const callback = vi.fn()
      tv.on('PaneRemoved', callback)

      tv.removePane(pane.id)
      expect(callback).toHaveBeenCalledTimes(1)
    })

    it('does not emit when quiet option is true', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      const callback = vi.fn()
      tv.on('PaneRemoved', callback)

      tv.removePane(pane.id, { quiet: true })
      expect(callback).not.toHaveBeenCalled()
    })

    it('emits AllTabsClosed when last pane removed', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      const callback = vi.fn()
      tv.on('AllTabsClosed', callback)

      tv.removePane(pane.id)
      expect(callback).toHaveBeenCalledTimes(1)
    })
  })

  describe('showNextPane/showPreviousPane', () => {
    it('cycles to next pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      tv.showPaneByIndex(0)
      tv.showNextPane()
      expect(tv.getActivePaneIndex()).toBe(1)
    })

    it('wraps around to first pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      tv.showPaneByIndex(1)
      tv.showNextPane()
      expect(tv.getActivePaneIndex()).toBe(0)
    })

    it('cycles to previous pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      tv.showPaneByIndex(2)
      tv.showPreviousPane()
      expect(tv.getActivePaneIndex()).toBe(1)
    })

    it('wraps around to last pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      tv.showPaneByIndex(0)
      tv.showPreviousPane()
      expect(tv.getActivePaneIndex()).toBe(1)
    })
  })

  describe('hideAllPanes', () => {
    it('deactivates all panes', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      tv.hideAllPanes()
      expect(tv.activePaneId.value).toBeNull()
      expect(tv.panes.value.every((p) => !p.isActive)).toBe(true)
    })
  })

  describe('resizeTabHandles', () => {
    it('calculates widths based on container width', () => {
      const tv = useTabView({ resizeTabHandles: true, maxHandleWidth: 128 })
      tv.setContainerWidth(300)
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      // 300 / 3 = 100, which is within 30-128 range
      for (const [, width] of tv.handleWidths.value) {
        expect(width).toBe(100)
      }
    })

    it('clamps to maxHandleWidth', () => {
      const tv = useTabView({ resizeTabHandles: true, maxHandleWidth: 128 })
      tv.setContainerWidth(1000)
      tv.addPane(createPane('Tab 1'))

      // 1000 / 1 = 1000, clamped to 128
      for (const [, width] of tv.handleWidths.value) {
        expect(width).toBe(128)
      }
    })

    it('clamps to minHandleWidth', () => {
      const tv = useTabView({ resizeTabHandles: true, minHandleWidth: 30 })
      tv.setContainerWidth(50)
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      // 50 / 3 ≈ 16, clamped to 30
      for (const [, width] of tv.handleWidths.value) {
        expect(width).toBe(30)
      }
    })
  })

  describe('createPanes', () => {
    it('creates multiple panes from data array', () => {
      const tv = useTabView()
      tv.createPanes([
        createPane('Tab 1'),
        createPane('Tab 2'),
        createPane('Tab 3'),
      ])

      expect(tv.panes.value).toHaveLength(3)
      expect(tv.panes.value[0].title).toBe('Tab 1')
      expect(tv.panes.value[1].title).toBe('Tab 2')
      expect(tv.panes.value[2].title).toBe('Tab 3')
    })

    it('activates the first pane', () => {
      const tv = useTabView()
      tv.createPanes([
        createPane('Tab 1'),
        createPane('Tab 2'),
      ])

      expect(tv.panes.value[0].isActive).toBe(true)
    })
  })

  describe('query methods', () => {
    it('getPaneByName returns correct pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      const pane = tv.getPaneByName('Tab 2')
      expect(pane?.title).toBe('Tab 2')
    })

    it('getPaneById returns correct pane', () => {
      const tv = useTabView()
      const added = tv.addPane(createPane('Tab 1'))

      const pane = tv.getPaneById(added.id)
      expect(pane?.title).toBe('Tab 1')
    })

    it('getPaneByIndex returns correct pane', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      const pane = tv.getPaneByIndex(1)
      expect(pane?.title).toBe('Tab 2')
    })

    it('checkPaneExistenceById works correctly', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      expect(tv.checkPaneExistenceById(pane.id)).toBe(true)
      expect(tv.checkPaneExistenceById('non-existent')).toBe(false)
    })

    it('getHandleByPane returns correct handle', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      const handle = tv.getHandleByPane(pane.id)
      expect(handle?.paneId).toBe(pane.id)
    })
  })

  describe('mutations', () => {
    it('setPaneTitle updates pane and handle titles', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Old Title'))

      tv.setPaneTitle(pane.id, 'New Title')
      expect(tv.panes.value[0].title).toBe('New Title')
      expect(tv.handles.value[0].title).toBe('New Title')
    })

    it('hideCloseIcon hides close button on handle', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      tv.hideCloseIcon(pane.id)
      expect(tv.handles.value[0].closable).toBe(false)
    })

    it('toggleHandleContainer toggles visibility', () => {
      const tv = useTabView()
      expect(tv.handleContainerHidden.value).toBe(false)

      tv.toggleHandleContainer()
      expect(tv.handleContainerHidden.value).toBe(true)

      tv.toggleHandleContainer()
      expect(tv.handleContainerHidden.value).toBe(false)
    })
  })

  describe('handleCloseAction', () => {
    it('removes pane and emits PaneRemovedByUserAction', () => {
      const tv = useTabView()
      const pane = tv.addPane(createPane('Tab'))

      const callback = vi.fn()
      tv.on('PaneRemovedByUserAction', callback)

      tv.handleCloseAction(pane.id)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(tv.panes.value).toHaveLength(0)
    })
  })

  describe('reorderPanes', () => {
    it('reorders panes and handles', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))
      tv.addPane(createPane('Tab 3'))

      tv.reorderPanes(0, 2)
      expect(tv.panes.value[0].title).toBe('Tab 2')
      expect(tv.panes.value[1].title).toBe('Tab 3')
      expect(tv.panes.value[2].title).toBe('Tab 1')
    })

    it('emits TabsSorted event', () => {
      const tv = useTabView()
      tv.addPane(createPane('Tab 1'))
      tv.addPane(createPane('Tab 2'))

      const callback = vi.fn()
      tv.on('TabsSorted', callback)

      tv.reorderPanes(0, 1)
      expect(callback).toHaveBeenCalledTimes(1)
    })
  })
})
