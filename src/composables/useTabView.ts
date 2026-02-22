import { ref, computed, type Ref } from 'vue'
import type { TabPaneOptions, TabPaneState, TabHandleState } from '../types/tab'
import type { TabViewEvents } from '../types/events'
import { generateId } from '../utils/id'
import { clamp } from '../utils/clamp'

export interface UseTabViewOptions {
  resizeTabHandles?: boolean
  maxHandleWidth?: number
  minHandleWidth?: number
  lastTabHandleMargin?: number
  sortable?: boolean
  hideHandleContainer?: boolean
  hideHandleCloseIcons?: boolean
  enableMoveTabHandle?: boolean
  detachPanes?: boolean
  closeOnAllEmpty?: boolean
  paneData?: TabPaneOptions[]
}

export interface RemovePaneOptions {
  quiet?: boolean
  detach?: boolean
  askForSave?: boolean
}

type EventCallback = (...args: any[]) => void

export function useTabView(options: UseTabViewOptions = {}) {
  const {
    resizeTabHandles: shouldResizeTabHandles = false,
    maxHandleWidth = 128,
    minHandleWidth = 30,
    lastTabHandleMargin = 0,
    sortable = false,
    hideHandleContainer: initialHideHandleContainer = false,
    hideHandleCloseIcons: initialHideHandleCloseIcons = false,
    enableMoveTabHandle = false,
    detachPanes = true,
    closeOnAllEmpty = false,
    paneData: initialPaneData,
  } = options

  const panes = ref<TabPaneState[]>([])
  const handles = ref<TabHandleState[]>([])
  const activePaneId = ref<string | null>(null)
  const handleContainerHidden = ref(initialHideHandleContainer)
  const handleCloseIconsHidden = ref(initialHideHandleCloseIcons)
  const handleWidths = ref<Map<string, number>>(new Map())
  const containerWidth = ref(0)

  const eventListeners = new Map<string, Set<EventCallback>>()

  function on<K extends keyof TabViewEvents>(event: K, callback: EventCallback) {
    if (!eventListeners.has(event)) {
      eventListeners.set(event, new Set())
    }
    eventListeners.get(event)!.add(callback)
  }

  function off<K extends keyof TabViewEvents>(event: K, callback: EventCallback) {
    eventListeners.get(event)?.delete(callback)
  }

  function emit<K extends keyof TabViewEvents>(event: K, ...args: TabViewEvents[K]) {
    eventListeners.get(event)?.forEach((cb) => cb(...args))
  }

  const activePane = computed(() => {
    return panes.value.find((p) => p.id === activePaneId.value) ?? null
  })

  const visibleHandles = computed(() => {
    return handles.value.filter((h) => !h.isHidden)
  })

  function createPaneState(opts: TabPaneOptions): TabPaneState {
    return {
      id: opts.id ?? generateId(),
      title: opts.title,
      closable: opts.closable ?? true,
      options: opts,
      scrollPosition: { x: 0, y: 0 },
      isActive: false,
    }
  }

  function createHandleState(pane: TabPaneState): TabHandleState {
    const opts = pane.options
    return {
      paneId: pane.id,
      title: pane.title,
      isActive: false,
      isFocused: false,
      isDragging: false,
      isEditing: false,
      isHidden: opts.hiddenHandle ?? false,
      closable: pane.closable,
      editable: opts.editable ?? false,
      hasContextMenu: opts.hasContextMenu ?? false,
      dirty: opts.dirty ?? false,
      sortable,
      icon: opts.icon,
      tooltipPath: opts.tooltipPath,
      watchers: opts.watchers,
    }
  }

  function addPane(opts: TabPaneOptions, activate: boolean = true): TabPaneState {
    const pane = createPaneState(opts)
    const handle = createHandleState(pane)

    panes.value.push(pane)
    handles.value.push(handle)

    if (activate || panes.value.length === 1) {
      showPane(pane.id)
    }

    if (shouldResizeTabHandles) {
      resizeTabHandles()
    }

    emit('PaneAdded', pane)
    return pane
  }

  function removePane(id: string, removeOpts: RemovePaneOptions = {}): TabPaneState | null {
    const index = panes.value.findIndex((p) => p.id === id)
    if (index === -1) return null

    const pane = panes.value[index]

    panes.value.splice(index, 1)
    handles.value.splice(index, 1)

    if (pane.isActive && panes.value.length > 0) {
      const newIndex = clamp(index - 1, 0, panes.value.length - 1)
      showPaneByIndex(newIndex)
    }

    if (panes.value.length === 0) {
      activePaneId.value = null
      emit('AllTabsClosed')
    }

    if (!removeOpts.quiet) {
      emit('PaneRemoved', pane)
    }

    if (shouldResizeTabHandles) {
      resizeTabHandles()
    }

    return pane
  }

  function removePaneByName(name: string): TabPaneState | null {
    const pane = panes.value.find((p) => p.title === name)
    if (!pane) return null
    return removePane(pane.id)
  }

  function showPane(id: string) {
    const pane = panes.value.find((p) => p.id === id)
    if (!pane) return

    panes.value.forEach((p) => {
      p.isActive = false
    })
    handles.value.forEach((h) => {
      h.isActive = false
    })

    pane.isActive = true
    activePaneId.value = pane.id

    const handle = handles.value.find((h) => h.paneId === id)
    if (handle) {
      handle.isActive = true
    }

    emit('PaneDidShow', pane)
  }

  function showPaneByIndex(index: number) {
    const pane = panes.value[index]
    if (pane) {
      showPane(pane.id)
    }
  }

  function showPaneByName(name: string) {
    const pane = panes.value.find((p) => p.title === name)
    if (pane) {
      showPane(pane.id)
    }
  }

  function showNextPane() {
    const currentIndex = getActivePaneIndex()
    if (currentIndex === -1) return
    const nextIndex = (currentIndex + 1) % panes.value.length
    showPaneByIndex(nextIndex)
  }

  function showPreviousPane() {
    const currentIndex = getActivePaneIndex()
    if (currentIndex === -1) return
    const prevIndex = (currentIndex - 1 + panes.value.length) % panes.value.length
    showPaneByIndex(prevIndex)
  }

  function hideAllPanes() {
    panes.value.forEach((p) => {
      p.isActive = false
    })
    handles.value.forEach((h) => {
      h.isActive = false
    })
    activePaneId.value = null
  }

  function getActivePaneIndex(): number {
    return panes.value.findIndex((p) => p.id === activePaneId.value)
  }

  function getPaneByName(name: string): TabPaneState | null {
    return panes.value.find((p) => p.title === name) ?? null
  }

  function getPaneById(id: string): TabPaneState | null {
    return panes.value.find((p) => p.id === id) ?? null
  }

  function getPaneByIndex(index: number): TabPaneState | null {
    return panes.value[index] ?? null
  }

  function getPaneIndex(id: string): number {
    return panes.value.findIndex((p) => p.id === id)
  }

  function getHandleByIndex(index: number): TabHandleState | null {
    return handles.value[index] ?? null
  }

  function getHandleByPane(id: string): TabHandleState | null {
    return handles.value.find((h) => h.paneId === id) ?? null
  }

  function checkPaneExistenceById(id: string): boolean {
    return panes.value.some((p) => p.id === id)
  }

  function setPaneTitle(id: string, title: string) {
    const pane = panes.value.find((p) => p.id === id)
    if (pane) {
      pane.title = title
    }
    const handle = handles.value.find((h) => h.paneId === id)
    if (handle) {
      handle.title = title
    }
  }

  function hideCloseIcon(id: string) {
    const handle = handles.value.find((h) => h.paneId === id)
    if (handle) {
      handle.closable = false
    }
  }

  function hideHandleContainer() {
    handleContainerHidden.value = true
  }

  function showHandleContainer() {
    handleContainerHidden.value = false
  }

  function toggleHandleContainer() {
    handleContainerHidden.value = !handleContainerHidden.value
  }

  function hideHandleCloseIcons() {
    handleCloseIconsHidden.value = true
  }

  function showHandleCloseIcons() {
    handleCloseIconsHidden.value = false
  }

  function resizeTabHandles() {
    if (!shouldResizeTabHandles) return

    const visibleCount = visibleHandles.value.length
    if (visibleCount === 0) return

    const available = containerWidth.value - lastTabHandleMargin
    const calculated = Math.floor(available / visibleCount)
    const width = clamp(calculated, minHandleWidth, maxHandleWidth)

    handleWidths.value.clear()
    visibleHandles.value.forEach((h) => {
      handleWidths.value.set(h.paneId, width)
    })
  }

  function setContainerWidth(width: number) {
    containerWidth.value = width
    if (shouldResizeTabHandles) {
      resizeTabHandles()
    }
  }

  function createPanes(paneDataList: TabPaneOptions[]) {
    paneDataList.forEach((opts, i) => {
      addPane(opts, i === 0)
    })
  }

  function handleClicked(paneId: string) {
    showPane(paneId)
  }

  function handleCloseAction(id: string): TabPaneState | null {
    const pane = removePane(id)
    if (pane) {
      emit('PaneRemovedByUserAction', pane)
    }
    return pane
  }

  function reorderPanes(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) return
    if (fromIndex < 0 || fromIndex >= panes.value.length) return
    if (toIndex < 0 || toIndex >= panes.value.length) return

    const [pane] = panes.value.splice(fromIndex, 1)
    panes.value.splice(toIndex, 0, pane)

    const [handle] = handles.value.splice(fromIndex, 1)
    handles.value.splice(toIndex, 0, handle)

    emit('TabsSorted', [...handles.value])
  }

  // Initialize with paneData if provided
  if (initialPaneData) {
    createPanes(initialPaneData)
  }

  return {
    // State
    panes: panes as Ref<TabPaneState[]>,
    handles: handles as Ref<TabHandleState[]>,
    activePaneId,
    handleContainerHidden,
    handleCloseIconsHidden,
    handleWidths,
    containerWidth,

    // Computed
    activePane,
    visibleHandles,

    // Pane CRUD
    addPane,
    removePane,
    removePaneByName,
    showPane,
    showPaneByIndex,
    showPaneByName,
    showNextPane,
    showPreviousPane,
    hideAllPanes,

    // Queries
    getActivePaneIndex,
    getPaneByName,
    getPaneById,
    getPaneByIndex,
    getPaneIndex,
    getHandleByIndex,
    getHandleByPane,
    checkPaneExistenceById,

    // Mutations
    setPaneTitle,
    hideCloseIcon,
    hideHandleContainer,
    showHandleContainer,
    toggleHandleContainer,
    hideHandleCloseIcons,
    showHandleCloseIcons,
    resizeTabHandles,
    setContainerWidth,

    // Batch
    createPanes,

    // Interaction
    handleClicked,
    handleCloseAction,
    reorderPanes,

    // Events
    on,
    off,
    emit,
  }
}

export type UseTabViewReturn = ReturnType<typeof useTabView>
