import { describe, it, expect } from 'vitest'
import { useContextMenu } from '../../composables/useContextMenu'

describe('useContextMenu', () => {
  it('starts closed', () => {
    const menu = useContextMenu()
    expect(menu.isOpen.value).toBe(false)
    expect(menu.items.value).toEqual([])
    expect(menu.targetPaneId.value).toBeNull()
  })

  describe('open', () => {
    it('opens menu with items at position', () => {
      const menu = useContextMenu()
      const event = new MouseEvent('contextmenu', { clientX: 100, clientY: 200 })

      menu.open(event, 'pane-1', [
        { label: 'Close', action: () => {} },
        { label: 'Close Others', action: () => {} },
      ])

      expect(menu.isOpen.value).toBe(true)
      expect(menu.position.value).toEqual({ x: 100, y: 200 })
      expect(menu.items.value).toHaveLength(2)
      expect(menu.targetPaneId.value).toBe('pane-1')
    })
  })

  describe('close', () => {
    it('closes menu and resets state', () => {
      const menu = useContextMenu()
      const event = new MouseEvent('contextmenu', { clientX: 100, clientY: 200 })

      menu.open(event, 'pane-1', [{ label: 'Close', action: () => {} }])
      menu.close()

      expect(menu.isOpen.value).toBe(false)
      expect(menu.items.value).toEqual([])
      expect(menu.targetPaneId.value).toBeNull()
    })
  })
})
