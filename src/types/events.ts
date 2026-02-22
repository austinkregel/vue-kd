import type { TabPaneState, TabHandleState } from './tab'
import type { SplitDropZone, SplitPanelState } from './split'

export interface TabViewEvents {
  PaneAdded: [pane: TabPaneState]
  PaneRemoved: [pane: TabPaneState]
  PaneDidShow: [pane: TabPaneState]
  TabsSorted: [handles: TabHandleState[]]
  PaneRemovedByUserAction: [pane: TabPaneState]
  AllTabsClosed: []
  PlusHandleClicked: []
  CloseHandleClicked: []
  FullscreenHandleClicked: []
}

export interface TabPaneEvents {
  KDTabPaneActive: [pane: TabPaneState]
  KDTabPaneInactive: [pane: TabPaneState]
}

export interface TabHandleEvents {
  DragStarted: [handle: TabHandleState]
  DragInAction: [handle: TabHandleState]
  DragFinished: [handle: TabHandleState]
  HandleIndexHasChanged: [handle: TabHandleState, newIndex: number]
}

export interface TabRenameEvents {
  RenamingRequested: [paneId: string, newTitle: string]
}

export interface SplitViewEvents {
  NewSplitViewCreated: [panel: SplitPanelState, zone: SplitDropZone]
  SplitViewMerged: [panelId: string]
}

export type AllTabEvents =
  & TabViewEvents
  & TabPaneEvents
  & TabHandleEvents
  & TabRenameEvents
  & SplitViewEvents
