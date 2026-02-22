// Types
export type {
  TabPaneOptions,
  TabPaneState,
  TabHandleState,
  SplitDirection,
  SplitDropZone,
  SplitPanelState,
  LayoutSnapshot,
  TabViewEvents,
  TabPaneEvents,
  TabHandleEvents,
  TabRenameEvents,
  SplitViewEvents,
  AllTabEvents,
} from './types'

// Composables
export {
  useTabView,
  useTabHandleMoveNav,
  useTabViewWithForms,
  useScrollPreservation,
  useTabRename,
  useDragDrop,
  useDragState,
  provideDragState,
  DRAG_STATE_KEY,
  useContextMenu,
  useSavePrompt,
  useFullscreen,
  useSplitView,
} from './composables'

export type {
  UseTabViewOptions,
  UseTabViewReturn,
  RemovePaneOptions,
  UseTabViewWithFormsOptions,
  UseTabViewWithFormsReturn,
  FormTabData,
  FormFieldDef,
  DragState,
  ContextMenuItem,
  ContextMenuState,
  SavePromptResult,
  SavePromptState,
  UseSplitViewOptions,
  UseSplitViewReturn,
} from './composables'

// Components
export {
  TabView,
  TabPane,
  TabBar,
  TabHandle,
  TabHandleInput,
  TabHandleMoveNav,
  TabViewWithForms,
  SplitView,
  SplitDivider,
  SplitRegionOverlay,
  SplitRegionHandler,
  ContextMenu,
  SavePromptModal,
  PlusButton,
  CloseButton,
  FullscreenButton,
  GeneralHandles,
  FileTypeIcon,
} from './components'

// Utilities
export { generateId } from './utils/id'
export { getExtensionIndex, trimUntitledFileName } from './utils/filename'
export { clamp } from './utils/clamp'

// Styles
export { kodingPreset } from './styles/preset'
