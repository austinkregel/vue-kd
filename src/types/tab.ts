export interface TabPaneOptions {
  id?: string
  title: string
  closable?: boolean
  detachable?: boolean
  hiddenHandle?: boolean
  icon?: 'file' | 'terminal' | 'settings' | string
  tooltipPath?: string
  dirty?: boolean
  editable?: boolean
  hasContextMenu?: boolean
  readOnly?: boolean
  watchers?: string[]
  meta?: Record<string, unknown>
}

export interface TabPaneState extends Required<Pick<TabPaneOptions, 'id' | 'title' | 'closable'>> {
  options: TabPaneOptions
  scrollPosition: { x: number; y: number }
  isActive: boolean
}

export interface TabHandleState {
  paneId: string
  title: string
  isActive: boolean
  isFocused: boolean
  isDragging: boolean
  isEditing: boolean
  isHidden: boolean
  closable: boolean
  editable: boolean
  hasContextMenu: boolean
  dirty: boolean
  sortable: boolean
  icon?: string
  tooltipPath?: string
  watchers?: string[]
}
