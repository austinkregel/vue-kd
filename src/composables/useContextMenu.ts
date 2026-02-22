import { ref, type Ref } from 'vue'

export interface ContextMenuItem {
  label: string
  action: () => void
  disabled?: boolean
  separator?: boolean
}

export interface ContextMenuState {
  isOpen: Ref<boolean>
  position: Ref<{ x: number; y: number }>
  items: Ref<ContextMenuItem[]>
  targetPaneId: Ref<string | null>
  open: (event: MouseEvent, paneId: string, menuItems: ContextMenuItem[]) => void
  close: () => void
}

export function useContextMenu(): ContextMenuState {
  const isOpen = ref(false)
  const position = ref({ x: 0, y: 0 })
  const items = ref<ContextMenuItem[]>([])
  const targetPaneId = ref<string | null>(null)

  function open(event: MouseEvent, paneId: string, menuItems: ContextMenuItem[]) {
    event.preventDefault()
    event.stopPropagation()
    position.value = { x: event.clientX, y: event.clientY }
    items.value = menuItems
    targetPaneId.value = paneId
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
    items.value = []
    targetPaneId.value = null
  }

  return {
    isOpen,
    position,
    items,
    targetPaneId,
    open,
    close,
  }
}
