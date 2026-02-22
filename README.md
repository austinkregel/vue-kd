# @koding/vue-tabs

A Vue 3 + TypeScript tab system ported from the KD.js framework, styled with Tailwind CSS. Provides both **headless composables** and **pre-styled components** for building tabbed interfaces, split-panel layouts, and multi-step form wizards.

## Install

```bash
npm install @koding/vue-tabs
```

**Peer dependencies:** `vue ^3.4`, `tailwindcss ^3.4 || ^4.0`

## Quick Start

```vue
<script setup lang="ts">
import { TabView, useTabView } from '@koding/vue-tabs'

const tv = useTabView({
  paneData: [
    { title: 'index.ts', icon: 'file' },
    { title: 'Terminal', icon: 'terminal' },
  ],
})
</script>

<template>
  <TabView :tab-view="tv" :show-plus-button="true" style="height: 400px">
    <template #pane="{ pane }">
      <div class="p-4">Content of {{ pane.title }}</div>
    </template>
  </TabView>
</template>
```

## Tailwind Setup

Add the Koding preset to your `tailwind.config.ts`:

```ts
import { kodingPreset } from '@koding/vue-tabs'

export default {
  content: [
    './src/**/*.{vue,ts}',
    './node_modules/@koding/vue-tabs/dist/**/*.js',
  ],
  presets: [kodingPreset],
}
```

## Architecture

Every feature is a **composable first**, with pre-styled Vue components as thin wrappers:

| Layer | Use when... |
|-------|-------------|
| `useTabView()` + custom templates | You want full control over markup and styling |
| `<TabView>` component | You want the styled experience out of the box |

Shared drag state across split panels uses Vue `provide`/`inject` (see [Drag & Drop](#drag--drop)).

## Table of Contents

- [Composables](#composables)
  - [useTabView](#usetabview)
  - [useTabViewWithForms](#usetabviewwithforms)
  - [useTabHandleMoveNav](#usetabhandlemovenav)
  - [useSplitView](#usesplitview)
  - [useDragDrop](#usedragdrop)
  - [useTabRename](#usetabrename)
  - [useContextMenu](#usecontextmenu)
  - [useSavePrompt](#usesaveprompt)
  - [useFullscreen](#usefullscreen)
  - [useScrollPreservation](#usescrollpreservation)
- [Components](#components)
  - [TabView](#tabview)
  - [TabPane](#tabpane)
  - [TabBar](#tabbar)
  - [TabHandle](#tabhandle)
  - [TabViewWithForms](#tabviewwithforms-1)
  - [SplitView](#splitview)
  - [Leaf Components](#leaf-components)
- [Types](#types)
- [Utilities](#utilities)
- [Theming](#theming)
- [Examples](#examples)

---

## Composables

### useTabView

The core composable. Manages panes, handles, navigation, resize, and events.

```ts
import { useTabView } from '@koding/vue-tabs'

const tv = useTabView({
  sortable: true,
  resizeTabHandles: true,
  maxHandleWidth: 128,
  minHandleWidth: 30,
  paneData: [
    { title: 'Tab 1' },
    { title: 'Tab 2', closable: false },
  ],
})
```

#### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `paneData` | `TabPaneOptions[]` | — | Initial tabs to create |
| `sortable` | `boolean` | `false` | Enable drag-to-reorder |
| `resizeTabHandles` | `boolean` | `false` | Auto-size handles to fit container |
| `maxHandleWidth` | `number` | `128` | Max handle width (px) |
| `minHandleWidth` | `number` | `30` | Min handle width (px) |
| `lastTabHandleMargin` | `number` | `0` | Right margin reserved in handle bar |
| `hideHandleContainer` | `boolean` | `false` | Start with tab bar hidden |
| `hideHandleCloseIcons` | `boolean` | `false` | Start with close icons hidden |
| `enableMoveTabHandle` | `boolean` | `false` | Enable overflow scroll navigation |
| `detachPanes` | `boolean` | `true` | Allow pane detaching |
| `closeOnAllEmpty` | `boolean` | `false` | Emit `AllTabsClosed` on last close |

#### Returned API

**State** (all reactive `Ref`s):

```ts
tv.panes              // Ref<TabPaneState[]>
tv.handles            // Ref<TabHandleState[]>
tv.activePaneId       // Ref<string | null>
tv.activePane         // ComputedRef<TabPaneState | null>
tv.visibleHandles     // ComputedRef<TabHandleState[]>
tv.handleContainerHidden
tv.handleCloseIconsHidden
tv.handleWidths       // Ref<Map<string, number>>
```

**Pane CRUD:**

```ts
const pane = tv.addPane({ title: 'New Tab', icon: 'file' })
tv.addPane({ title: 'Background Tab' }, false)  // don't activate

tv.removePane(pane.id)
tv.removePane(pane.id, { quiet: true })  // suppress PaneRemoved event
tv.removePaneByName('Tab 1')

tv.createPanes([{ title: 'A' }, { title: 'B' }])
```

**Navigation:**

```ts
tv.showPane(id)
tv.showPaneByIndex(0)
tv.showPaneByName('Tab 1')
tv.showNextPane()       // wraps around
tv.showPreviousPane()   // wraps around
tv.hideAllPanes()
```

**Queries:**

```ts
tv.getActivePaneIndex()         // number
tv.getPaneByName('Tab 1')       // TabPaneState | null
tv.getPaneById(id)              // TabPaneState | null
tv.getPaneByIndex(0)            // TabPaneState | null
tv.getPaneIndex(id)             // number
tv.getHandleByIndex(0)          // TabHandleState | null
tv.getHandleByPane(id)          // TabHandleState | null
tv.checkPaneExistenceById(id)   // boolean
```

**Mutations:**

```ts
tv.setPaneTitle(id, 'Renamed')
tv.hideCloseIcon(id)
tv.hideHandleContainer()
tv.showHandleContainer()
tv.toggleHandleContainer()
tv.hideHandleCloseIcons()
tv.showHandleCloseIcons()
tv.resizeTabHandles()
tv.setContainerWidth(500)
tv.reorderPanes(0, 2)
```

**Interactions:**

```ts
tv.handleClicked(paneId)        // show pane
tv.handleCloseAction(paneId)    // remove + emit PaneRemovedByUserAction
```

**Events:**

```ts
tv.on('PaneAdded', (pane) => { ... })
tv.on('PaneRemoved', (pane) => { ... })
tv.on('PaneDidShow', (pane) => { ... })
tv.on('TabsSorted', (handles) => { ... })
tv.on('PaneRemovedByUserAction', (pane) => { ... })
tv.on('AllTabsClosed', () => { ... })

tv.off('PaneAdded', handler)
```

---

### useTabViewWithForms

Multi-step form wizard built on top of `useTabView`.

```ts
import { useTabViewWithForms } from '@koding/vue-tabs'

const forms = useTabViewWithForms({
  navigable: true,
  goToNextFormOnSubmit: true,
  forms: [
    {
      title: 'Account',
      fields: [
        { name: 'username', type: 'text', defaultValue: '' },
        { name: 'email', type: 'text', defaultValue: '' },
      ],
    },
    {
      title: 'Profile',
      fields: [
        { name: 'bio', type: 'textarea', defaultValue: '' },
      ],
    },
  ],
})

// Update a field
forms.setFieldValue(paneId, 'username', 'alice')

// Navigate
forms.goToNextForm()
forms.goToPreviousForm()
forms.submitCurrentForm()  // auto-advances if goToNextFormOnSubmit

// Collect all data
const data = forms.getFinalData()
// { username: 'alice', email: '', bio: '' }

// Computed state
forms.isFirstForm.value  // boolean
forms.isLastForm.value   // boolean
```

Returns everything from `useTabView` plus the form-specific methods above.

---

### useTabHandleMoveNav

Horizontal scroll navigation when tabs overflow their container.

```ts
import { useTabHandleMoveNav } from '@koding/vue-tabs'

const nav = useTabHandleMoveNav({
  containerRef: () => containerEl.value,
  tabsRef: () => tabsEl.value,
})

nav.isVisible.value   // true when tabs overflow
nav.move('left')      // scroll left by 50px
nav.move('right')     // scroll right by 50px
nav.move('initial')   // reset to 0
nav.checkOverflow()   // recalculate
```

Automatically adds/removes a `resize` listener on the window.

---

### useSplitView

Recursive split-panel layout with resize, snapshot, and restore.

```ts
import { useSplitView } from '@koding/vue-tabs'

const split = useSplitView({ minPanelSize: 50 })

// Split the root panel to the right
const newPanel = split.splitPanel(split.root.value.id, 'right')

// Split again vertically
split.splitPanel(newPanel!.id, 'bottom')

// Resize a panel
split.resizePanel(panelId, 0.7)  // 70% of parent

// Merge a panel back
split.mergePanel(panelId)

// Snapshot and restore
const snap = split.snapshot()
split.restore(snap)

// Query
split.allPanels.value   // all nodes in the tree
split.leafPanels.value  // only leaf nodes (with tabViewId)
split.findPanel(id)
split.findParent(id)
```

---

### useDragDrop

HTML5 drag-and-drop for tab reordering and cross-panel movement. Uses `provide`/`inject` for shared state.

```ts
import { provideDragState, useDragDrop } from '@koding/vue-tabs'

// At root (once)
const dragState = provideDragState()

// In each TabView panel
const dd = useDragDrop({
  tabViewId: 'panel-1',
  onReorder(fromIndex, toIndex) { tv.reorderPanes(fromIndex, toIndex) },
  onCrossMove(paneId, sourceId, targetIndex) { /* move between panels */ },
  onSplitDrop(paneId, sourceId, zone) { /* create split */ },
})

// Wire to DOM events
dd.handleDragStart(event, handle, index)
dd.handleDragOver(event, handleElements)
dd.handleDrop(event)
dd.handleDragEnd()
```

---

### useTabRename

Inline tab renaming with extension-aware text selection.

```ts
import { useTabRename } from '@koding/vue-tabs'

const rename = useTabRename()

// Start editing (returns false if tab is < 100px wide)
rename.startEditing('pane-id', 'file.ts', tabWidth)

// Get selection range (selects "file" in "file.ts")
rename.getSelectionRange('file.ts')  // { start: 0, end: 4 }

// User edits...
rename.editValue.value = 'renamed.ts'

// Confirm (returns null if unchanged or empty)
const result = rename.confirmEditing()
// { paneId: 'pane-id', newTitle: 'renamed.ts' }

// Or cancel
rename.cancelEditing()
```

---

### useContextMenu

Positioned right-click menu state.

```ts
import { useContextMenu } from '@koding/vue-tabs'

const menu = useContextMenu()

function onRightClick(event: MouseEvent, paneId: string) {
  menu.open(event, paneId, [
    { label: 'Close', action: () => tv.removePane(paneId) },
    { label: 'Close Others', action: () => { ... } },
    { label: '', action: () => {}, separator: true },
    { label: 'Copy Path', action: () => { ... } },
  ])
}

menu.isOpen.value       // boolean
menu.position.value     // { x, y }
menu.items.value        // ContextMenuItem[]
menu.targetPaneId.value // string | null
menu.close()
```

---

### useSavePrompt

Promise-based save/discard/cancel dialog.

```ts
import { useSavePrompt } from '@koding/vue-tabs'

const prompt = useSavePrompt()

async function closeTab(paneId: string) {
  const result = await prompt.prompt(paneId, 'unsaved.ts', ['alice'])
  // result: 'save' | 'discard' | 'cancel'

  if (result === 'save') {
    await saveFile(paneId)
    tv.removePane(paneId)
  } else if (result === 'discard') {
    tv.removePane(paneId)
  }
  // cancel: do nothing
}
```

The `TabView` component wires this up automatically for tabs with `dirty: true`.

---

### useFullscreen

Simple boolean toggle for fullscreen state.

```ts
import { useFullscreen } from '@koding/vue-tabs'

const fs = useFullscreen()

fs.isFullscreen.value  // boolean
fs.toggle()
fs.enter()
fs.exit()
```

---

### useScrollPreservation

Save and restore scroll positions per pane.

```ts
import { useScrollPreservation } from '@koding/vue-tabs'

const scroll = useScrollPreservation()

scroll.save('pane-1', element)
scroll.restore('pane-1', element)
scroll.get('pane-1')    // { x: 0, y: 150 }
scroll.clear('pane-1')
```

`TabPane.vue` uses this internally — you only need it for headless usage.

---

## Components

### TabView

The main container. Composes `TabBar` + `TabPane[]` + optional `ContextMenu` and `SavePromptModal`.

```vue
<TabView
  :tab-view="tv"
  :show-plus-button="true"
  :show-close-button="false"
  :show-fullscreen-button="true"
  :show-move-nav="false"
  :detachable="true"
  @plus="onAddTab"
  @close="onClose"
  @fullscreen="onFullscreen"
  @pane-added="onPaneAdded"
  @pane-removed="onPaneRemoved"
  @pane-did-show="onPaneShown"
  @tabs-sorted="onTabsSorted"
  @rename="onRename"
  @context-menu="onContextMenu"
>
  <template #pane="{ pane }">
    <MyEditor v-if="pane.options.icon === 'file'" :file="pane.title" />
    <MyTerminal v-else-if="pane.options.icon === 'terminal'" />
  </template>
</TabView>
```

**Slots:**

| Slot | Props | Description |
|------|-------|-------------|
| `bar` | `{ handles, activePaneId }` | Replace the entire tab bar |
| `pane` | `{ pane }` | Content for each pane |
| `context-menu` | `{ contextMenu }` | Replace the context menu |
| `save-prompt` | `{ savePrompt }` | Replace the save prompt modal |

**Exposed via ref:**

```ts
const tabViewRef = ref()

tabViewRef.value.tabView      // UseTabViewReturn
tabViewRef.value.rename       // useTabRename return
tabViewRef.value.contextMenu  // useContextMenu return
tabViewRef.value.savePrompt   // useSavePrompt return
tabViewRef.value.fullscreen   // useFullscreen return
```

You can either pass a `tabView` prop (external composable) or an `options` prop (creates one internally).

---

### TabPane

Individual pane container with scroll preservation and lazy rendering.

```vue
<TabPane :pane="pane" :detachable="false">
  <div>Pane content here</div>
</TabPane>
```

When `detachable` is `true`, inactive panes are removed from the DOM (`v-if`). When `false`, they stay mounted but hidden (`v-show`), which preserves internal component state.

---

### TabBar

The tab handle strip. Renders all `TabHandle`s, plus optional `PlusButton`, `CloseButton`, `FullscreenButton`, and `TabHandleMoveNav`.

Usually you don't use this directly — `TabView` renders it for you. Use the `bar` slot on `TabView` if you need a custom layout.

---

### TabHandle

A single tab button. Shows title, icon, dirty indicator, close button, and supports drag, double-click rename, and context menu.

```vue
<TabHandle
  :handle="handle"
  :width="120"
  :hide-close-icon="false"
  @click="onTabClick"
  @close="onTabClose"
  @dblclick="onStartRename"
/>
```

Exposes `getWidth()` and `el` via template ref.

---

### TabViewWithForms

Pre-built form wizard component.

```vue
<TabViewWithForms :options="formOptions">
  <template #form="{ pane, formData, setField }">
    <input
      :value="formData?.username"
      @input="setField('username', $event.target.value)"
    />
  </template>
</TabViewWithForms>
```

Shows Previous/Next navigation buttons. Exposes `getFinalData()` via ref.

---

### SplitView

Recursive split-panel container. Renders `SplitDivider` between children.

```vue
<SplitView :panel="splitView.root.value" :min-panel-size="100">
  <template #default="{ panel, tabViewId }">
    <TabView v-if="tabViewId" :tab-view="getTabView(tabViewId)" />
  </template>
</SplitView>
```

---

### Leaf Components

Small, self-contained building blocks:

| Component | Purpose |
|-----------|---------|
| `PlusButton` | "+" add tab button |
| `CloseButton` | "x" close button (20x20px) |
| `FullscreenButton` | Expand/shrink toggle |
| `FileTypeIcon` | Icon for `file`, `terminal`, or `settings` |
| `GeneralHandles` | Hover-reveal container for action buttons |
| `TabHandleInput` | Inline rename input field |
| `ContextMenu` | Positioned dropdown menu |
| `SavePromptModal` | Save/discard/cancel dialog |
| `SplitDivider` | Draggable resize bar |
| `SplitRegionOverlay` | 4-zone drop overlay |
| `SplitRegionHandler` | Individual drop zone |

---

## Types

### TabPaneOptions

```ts
interface TabPaneOptions {
  id?: string
  title: string
  closable?: boolean        // default: true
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
```

### TabPaneState

```ts
interface TabPaneState {
  id: string
  title: string
  closable: boolean
  options: TabPaneOptions
  scrollPosition: { x: number; y: number }
  isActive: boolean
}
```

### TabHandleState

```ts
interface TabHandleState {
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
```

### Split Types

```ts
type SplitDirection = 'horizontal' | 'vertical'
type SplitDropZone = 'top' | 'bottom' | 'left' | 'right'

interface SplitPanelState {
  id: string
  direction?: SplitDirection
  ratio: number
  children?: SplitPanelState[]
  tabViewId?: string
}

interface LayoutSnapshot {
  root: SplitPanelState
  timestamp: number
}
```

### Event Maps

```ts
interface TabViewEvents {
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
```

---

## Utilities

```ts
import { generateId, getExtensionIndex, trimUntitledFileName, clamp } from '@koding/vue-tabs'

generateId()                        // crypto.randomUUID()
getExtensionIndex('file.ts')        // 4
getExtensionIndex('.gitignore')     // -1
trimUntitledFileName('Untitled.txt') // ''
clamp(150, 30, 128)                 // 128
```

---

## Theming

The library ships a Tailwind preset with the Koding dark theme:

| Token | Value | Usage |
|-------|-------|-------|
| `panel-bg` | `#2B2B30` | Main panel background |
| `header-bg` | `#131315` | Tab bar background |
| `tab-inactive` | `#5C5C5C` | Inactive tab text |
| `tab-active` | `#9C9C9C` | Active tab text |
| `tab-focused` | `#FFFFFF` | Focused tab text |
| `accent` | `#67A2EE` | Accent color (buttons, links) |
| `input-bg` | `#121212` | Input backgrounds |
| `input-border` | `#4e4e4e` | Input/modal borders |
| `input-text` | `#b2b2b2` | Input text |
| `split-region` | `rgba(20,181,96,0.6)` | Drop zone highlight |

Spacing: `tab-h: 37px`. Transitions: `fast: 177ms`, `split: 347ms`.

Override any token by extending your own Tailwind config after the preset.

---

## Examples

### Basic Tab View

```vue
<script setup lang="ts">
import { TabView, useTabView } from '@koding/vue-tabs'

const tv = useTabView()

function addTab() {
  const n = tv.panes.value.length + 1
  tv.addPane({ title: `Tab ${n}`, icon: 'file', closable: true })
}
</script>

<template>
  <TabView :tab-view="tv" :show-plus-button="true" @plus="addTab" style="height: 300px">
    <template #pane="{ pane }">
      <p style="padding: 16px">{{ pane.title }}</p>
    </template>
  </TabView>
</template>
```

### Editable Tabs with Save Prompt

```vue
<script setup lang="ts">
import { TabView, useTabView } from '@koding/vue-tabs'

const tv = useTabView({
  paneData: [
    { title: 'readme.md', editable: true, dirty: true, icon: 'file' },
    { title: 'index.ts', editable: true, icon: 'file' },
  ],
})
</script>

<template>
  <TabView
    :tab-view="tv"
    style="height: 300px"
    @rename="(id, title) => console.log('Renamed:', id, title)"
  >
    <template #pane="{ pane }">
      <p style="padding: 16px">
        {{ pane.title }}
        <em v-if="pane.options.dirty">(unsaved)</em>
      </p>
    </template>
  </TabView>
</template>
```

Double-click a tab to rename. Close a dirty tab to see the save prompt.

### Split Panel IDE

```vue
<script setup lang="ts">
import { TabView, SplitView, useTabView, useSplitView, provideDragState } from '@koding/vue-tabs'
import type { UseTabViewReturn } from '@koding/vue-tabs'

provideDragState()
const split = useSplitView()
const tabViews = new Map<string, UseTabViewReturn>()

function getTabView(id: string) {
  if (!tabViews.has(id)) {
    tabViews.set(id, useTabView({
      sortable: true,
      paneData: [{ title: `panel-${id.slice(0, 4)}.ts`, icon: 'file' }],
    }))
  }
  return tabViews.get(id)!
}
</script>

<template>
  <SplitView :panel="split.root.value" :min-panel-size="100" style="height: 600px">
    <template #default="{ tabViewId }">
      <TabView
        v-if="tabViewId"
        :tab-view="getTabView(tabViewId)"
        :show-plus-button="true"
        :show-fullscreen-button="true"
      >
        <template #pane="{ pane }">
          <div style="padding: 16px">{{ pane.title }}</div>
        </template>
      </TabView>
    </template>
  </SplitView>
</template>
```

### Multi-Step Form Wizard

```vue
<script setup lang="ts">
import { TabViewWithForms } from '@koding/vue-tabs'
import { ref } from 'vue'

const formRef = ref()

const options = {
  navigable: true,
  goToNextFormOnSubmit: true,
  forms: [
    {
      title: 'Account',
      fields: [
        { name: 'username', type: 'text' as const, label: 'Username', defaultValue: '' },
        { name: 'email', type: 'text' as const, label: 'Email', defaultValue: '' },
      ],
    },
    {
      title: 'Preferences',
      fields: [
        { name: 'theme', type: 'select' as const, label: 'Theme', defaultValue: 'dark',
          options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] },
      ],
    },
  ],
}

function onFinish() {
  console.log(formRef.value.getFinalData())
}
</script>

<template>
  <TabViewWithForms ref="formRef" :options="options" style="height: 400px">
    <template #form="{ pane, formData, setField }">
      <div style="padding: 16px">
        <h3>{{ pane.title }}</h3>
        <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
      </div>
    </template>
  </TabViewWithForms>
</template>
```

### Headless Usage (Composable Only)

```vue
<script setup lang="ts">
import { useTabView } from '@koding/vue-tabs'

const tv = useTabView({ paneData: [{ title: 'One' }, { title: 'Two' }] })
</script>

<template>
  <div class="my-custom-tabs">
    <button
      v-for="handle in tv.handles.value"
      :key="handle.paneId"
      :class="{ active: handle.isActive }"
      @click="tv.showPane(handle.paneId)"
    >
      {{ handle.title }}
    </button>
  </div>
  <div v-for="pane in tv.panes.value" :key="pane.id" v-show="pane.isActive">
    <slot :pane="pane" />
  </div>
</template>
```

---

## Scripts

```bash
npm run dev              # Vite dev server
npm run build            # Type check + production build
npm run typecheck        # vue-tsc --noEmit
npm run test             # vitest run
npm run test:watch       # vitest (watch mode)
npm run test:coverage    # vitest with v8 coverage
npm run storybook        # Storybook on port 6006
npm run build-storybook  # Static Storybook build
```

## License

MIT
