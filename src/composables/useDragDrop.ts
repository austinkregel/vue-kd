import { ref, inject, provide, type InjectionKey, type Ref } from 'vue'
import type { TabHandleState } from '../types/tab'
import type { SplitDropZone } from '../types/split'

export interface DragState {
  isDragging: Ref<boolean>
  dragSourceTabViewId: Ref<string | null>
  dragSourcePaneId: Ref<string | null>
  dragHandle: Ref<TabHandleState | null>
  dropTargetTabViewId: Ref<string | null>
  dropInsertIndex: Ref<number>
  dropZone: Ref<SplitDropZone | null>
}

export const DRAG_STATE_KEY: InjectionKey<DragState> = Symbol('drag-state')

export function provideDragState(): DragState {
  const state: DragState = {
    isDragging: ref(false),
    dragSourceTabViewId: ref(null),
    dragSourcePaneId: ref(null),
    dragHandle: ref(null),
    dropTargetTabViewId: ref(null),
    dropInsertIndex: ref(-1),
    dropZone: ref(null),
  }
  provide(DRAG_STATE_KEY, state)
  return state
}

export function useDragState(): DragState {
  const state = inject(DRAG_STATE_KEY)
  if (!state) {
    throw new Error('useDragState must be used within a provideDragState context')
  }
  return state
}

export function useDragDrop(options: {
  tabViewId: string
  onReorder?: (fromIndex: number, toIndex: number) => void
  onCrossMove?: (sourcePaneId: string, sourceTabViewId: string, targetIndex: number) => void
  onSplitDrop?: (sourcePaneId: string, sourceTabViewId: string, zone: SplitDropZone) => void
}) {
  const dragState = useDragState()

  function handleDragStart(
    event: DragEvent,
    handle: TabHandleState,
    paneIndex: number,
  ) {
    if (!event.dataTransfer) return

    // Firefox requires data to be set
    event.dataTransfer.setData('text/plain', ' ')
    event.dataTransfer.effectAllowed = 'move'

    dragState.isDragging.value = true
    dragState.dragSourceTabViewId.value = options.tabViewId
    dragState.dragSourcePaneId.value = handle.paneId
    dragState.dragHandle.value = { ...handle, isDragging: true }
  }

  function handleDragEnd() {
    dragState.isDragging.value = false
    dragState.dragSourceTabViewId.value = null
    dragState.dragSourcePaneId.value = null
    dragState.dragHandle.value = null
    dragState.dropTargetTabViewId.value = null
    dragState.dropInsertIndex.value = -1
    dragState.dropZone.value = null
  }

  function handleDragOver(event: DragEvent, handleElements: HTMLElement[]) {
    event.preventDefault()
    if (!event.dataTransfer) return

    event.dataTransfer.dropEffect = 'move'
    dragState.dropTargetTabViewId.value = options.tabViewId

    // Calculate insertion index from mouse position
    const mouseX = event.clientX
    let insertIndex = handleElements.length

    for (let i = 0; i < handleElements.length; i++) {
      const rect = handleElements[i].getBoundingClientRect()
      const midpoint = rect.left + rect.width / 2
      if (mouseX < midpoint) {
        insertIndex = i
        break
      }
    }

    dragState.dropInsertIndex.value = insertIndex
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault()

    const sourcePaneId = dragState.dragSourcePaneId.value
    const sourceTabViewId = dragState.dragSourceTabViewId.value
    const dropZone = dragState.dropZone.value
    const insertIndex = dragState.dropInsertIndex.value

    if (!sourcePaneId || !sourceTabViewId) {
      handleDragEnd()
      return
    }

    if (dropZone) {
      // Split drop
      options.onSplitDrop?.(sourcePaneId, sourceTabViewId, dropZone)
    } else if (sourceTabViewId === options.tabViewId) {
      // Same tab view reorder
      options.onReorder?.(
        dragState.dropInsertIndex.value,
        insertIndex,
      )
    } else {
      // Cross-panel move
      options.onCrossMove?.(sourcePaneId, sourceTabViewId, insertIndex)
    }

    handleDragEnd()
  }

  function handleSplitZoneEnter(zone: SplitDropZone) {
    dragState.dropZone.value = zone
  }

  function handleSplitZoneLeave() {
    dragState.dropZone.value = null
  }

  return {
    dragState,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDrop,
    handleSplitZoneEnter,
    handleSplitZoneLeave,
  }
}
