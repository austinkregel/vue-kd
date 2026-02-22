export type SplitDirection = 'horizontal' | 'vertical'

export type SplitDropZone = 'top' | 'bottom' | 'left' | 'right'

export interface SplitPanelState {
  id: string
  direction?: SplitDirection
  ratio: number
  children?: SplitPanelState[]
  tabViewId?: string
}

export interface LayoutSnapshot {
  root: SplitPanelState
  timestamp: number
}
