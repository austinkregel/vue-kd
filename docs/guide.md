# Usage Guide

This guide walks through common usage patterns from simple to advanced.

## Getting Started

### Installation

```bash
npm install @koding/vue-tabs
```

### Tailwind CSS Setup

The library's components use Tailwind utility classes. Add the preset and content path:

```ts
// tailwind.config.ts
import { kodingPreset } from '@koding/vue-tabs'

export default {
  content: [
    './src/**/*.{vue,ts}',
    './node_modules/@koding/vue-tabs/dist/**/*.js',
  ],
  presets: [kodingPreset],
}
```

If you're using Tailwind v4 with CSS-based config, you can import the preset tokens directly from the module.

---

## 1. Simple Tab View

The quickest way to get a working tab interface:

```vue
<script setup lang="ts">
import { TabView, useTabView } from '@koding/vue-tabs'

const tv = useTabView({
  paneData: [
    { title: 'Home' },
    { title: 'Settings', icon: 'settings' },
  ],
})
</script>

<template>
  <TabView :tab-view="tv" style="height: 400px">
    <template #pane="{ pane }">
      <div class="p-4 text-white">{{ pane.title }} content</div>
    </template>
  </TabView>
</template>
```

The `#pane` slot receives the current `TabPaneState` object. Content is shown/hidden reactively as tabs are clicked.

---

## 2. Adding and Removing Tabs

```vue
<script setup lang="ts">
import { TabView, useTabView } from '@koding/vue-tabs'

const tv = useTabView()
let counter = 0

function addTab() {
  counter++
  tv.addPane({
    title: `Document ${counter}`,
    icon: 'file',
    closable: true,
    editable: true,
  })
}
</script>

<template>
  <TabView :tab-view="tv" :show-plus-button="true" @plus="addTab" style="height: 400px">
    <template #pane="{ pane }">
      <div class="p-4 text-white">{{ pane.title }}</div>
    </template>
  </TabView>
</template>
```

Clicking a tab's "x" button calls `handleCloseAction()` internally, which removes the pane and emits `PaneRemovedByUserAction`.

### Programmatic Removal

```ts
// By ID
tv.removePane(pane.id)

// By name
tv.removePaneByName('Document 1')

// Silently (no PaneRemoved event)
tv.removePane(pane.id, { quiet: true })
```

---

## 3. Tab with Unsaved Changes (Dirty State)

Mark a tab as dirty to show a save prompt when the user tries to close it:

```ts
const pane = tv.addPane({
  title: 'unsaved.ts',
  dirty: true,           // shows dot indicator on tab
  watchers: ['alice'],   // optional: shown in save prompt
})
```

When the user clicks "x" on a dirty tab, `TabView` automatically shows `SavePromptModal` with three choices:
- **Save and Close** — emits `save`, then removes
- **Don't Save** — removes immediately
- **Cancel** — keeps the tab open

To toggle dirty state later:

```ts
const handle = tv.getHandleByPane(pane.id)
if (handle) handle.dirty = true
```

---

## 4. Inline Tab Renaming

Double-click a tab to rename it (only works on tabs with `editable: true`).

```ts
tv.addPane({ title: 'file.ts', editable: true })
```

Behavior:
- The filename portion is auto-selected (e.g., "file" in "file.ts")
- Press **Enter** to confirm
- Press **Escape** or click elsewhere to cancel
- Tabs narrower than 100px cannot be renamed (not enough space)

Listen for rename events:

```vue
<TabView :tab-view="tv" @rename="(paneId, newTitle) => handleRename(paneId, newTitle)" />
```

---

## 5. Keyboard Navigation

```ts
tv.showNextPane()       // cycle forward (wraps)
tv.showPreviousPane()   // cycle backward (wraps)
tv.showPaneByIndex(0)   // jump to specific index
tv.showPaneByName('Settings')
```

Wire to keyboard shortcuts in your app:

```ts
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Tab') {
    e.shiftKey ? tv.showPreviousPane() : tv.showNextPane()
  }
})
```

---

## 6. Drag-to-Reorder Tabs

Enable with `sortable: true`:

```ts
const tv = useTabView({ sortable: true, paneData: [...] })
```

Tabs become draggable. Drop position is calculated by mouse position relative to tab midpoints.

Listen for reorder:

```ts
tv.on('TabsSorted', (handles) => {
  console.log('New order:', handles.map(h => h.title))
})
```

---

## 7. Tab Overflow Navigation

When there are more tabs than can fit, show scroll arrows:

```vue
<TabView :tab-view="tv" :show-move-nav="true">
  ...
</TabView>
```

Left/right arrow buttons appear automatically when tabs overflow the container. They scroll the tab strip by 50px per click.

---

## 8. Auto-Resizing Tab Handles

Make tab handles resize to fit the available width:

```ts
const tv = useTabView({
  resizeTabHandles: true,
  maxHandleWidth: 128,
  minHandleWidth: 30,
  lastTabHandleMargin: 90, // reserve space for action buttons
})
```

Handles are recalculated whenever:
- A pane is added or removed
- The container resizes (tracked via `ResizeObserver`)

---

## 9. Context Menu

Right-click tabs to show a context menu (tabs need `hasContextMenu: true`):

```ts
tv.addPane({ title: 'file.ts', hasContextMenu: true })
```

Handle the event in `TabView`:

```vue
<TabView
  :tab-view="tv"
  @context-menu="onContextMenu"
>
  ...
</TabView>
```

```ts
import { useContextMenu, type ContextMenuItem } from '@koding/vue-tabs'

const menu = useContextMenu()

function onContextMenu(event: MouseEvent, paneId: string) {
  menu.open(event, paneId, [
    { label: 'Close', action: () => tv.removePane(paneId) },
    { label: 'Close Others', action: () => closeOthers(paneId) },
    { label: 'Close All', action: () => closeAll() },
    { label: '', action: () => {}, separator: true },
    { label: 'Copy Path', action: () => copyPath(paneId) },
  ])
}
```

Or override the context menu slot for a custom menu component:

```vue
<TabView :tab-view="tv">
  <template #context-menu="{ contextMenu }">
    <MyCustomMenu v-if="contextMenu.isOpen.value" :items="contextMenu.items.value" />
  </template>
</TabView>
```

---

## 10. Split Panel Layout

Build an IDE-like multi-panel layout:

```vue
<script setup lang="ts">
import {
  TabView, SplitView,
  useTabView, useSplitView, provideDragState,
  type UseTabViewReturn,
} from '@koding/vue-tabs'

// Shared drag state for cross-panel tab moves
provideDragState()

const split = useSplitView({ minPanelSize: 100 })
const tabViews = new Map<string, UseTabViewReturn>()

function getTabView(id: string): UseTabViewReturn {
  if (!tabViews.has(id)) {
    tabViews.set(id, useTabView({
      sortable: true,
      paneData: [{ title: `editor-${id.slice(0, 4)}.ts`, icon: 'file' }],
    }))
  }
  return tabViews.get(id)!
}

// Split the initial panel
function splitRight() {
  split.splitPanel(split.root.value.id, 'right')
}
</script>

<template>
  <button @click="splitRight">Split Right</button>

  <SplitView :panel="split.root.value" :min-panel-size="100" style="height: 600px">
    <template #default="{ tabViewId }">
      <TabView
        v-if="tabViewId"
        :tab-view="getTabView(tabViewId)"
        :show-plus-button="true"
        :show-fullscreen-button="true"
      >
        <template #pane="{ pane }">
          <div class="p-4 text-white font-mono">{{ pane.title }}</div>
        </template>
      </TabView>
    </template>
  </SplitView>
</template>
```

### Split Operations

```ts
// Split any panel in 4 directions
split.splitPanel(panelId, 'right')   // horizontal split
split.splitPanel(panelId, 'left')
split.splitPanel(panelId, 'bottom')  // vertical split
split.splitPanel(panelId, 'top')

// Resize a panel (0.1 to 0.9)
split.resizePanel(panelId, 0.7)

// Merge a panel back
split.mergePanel(panelId)

// Save and restore layout
const snapshot = split.snapshot()
localStorage.setItem('layout', JSON.stringify(snapshot))

const saved = JSON.parse(localStorage.getItem('layout')!)
split.restore(saved)
```

---

## 11. Multi-Step Form Wizard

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
      title: 'Step 1: Account',
      fields: [
        { name: 'email', type: 'text' as const, label: 'Email', defaultValue: '' },
        { name: 'password', type: 'text' as const, label: 'Password', defaultValue: '' },
      ],
    },
    {
      title: 'Step 2: Profile',
      fields: [
        { name: 'name', type: 'text' as const, label: 'Full Name', defaultValue: '' },
        { name: 'bio', type: 'textarea' as const, label: 'Bio', defaultValue: '' },
      ],
    },
  ],
}

function finish() {
  const data = formRef.value.getFinalData()
  console.log(data) // { email, password, name, bio }
}
</script>

<template>
  <TabViewWithForms ref="formRef" :options="options" style="height: 400px">
    <template #form="{ pane, formData, setField }">
      <div class="p-4 space-y-3">
        <h2 class="text-white text-lg">{{ pane.title }}</h2>
        <div v-for="field in pane.options.meta?.formFields" :key="field.name">
          <label class="block text-sm text-gray-400 mb-1">{{ field.label }}</label>
          <input
            class="w-full bg-gray-800 text-white px-2 py-1 rounded"
            :value="formData?.[field.name]"
            @input="setField(field.name, ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>
    </template>
  </TabViewWithForms>
</template>
```

The component shows Previous/Next buttons at the bottom. The last step shows "Finish" instead of "Next".

---

## 12. Fullscreen Mode

Enable per-panel fullscreen:

```vue
<TabView
  :tab-view="tv"
  :show-fullscreen-button="true"
  @fullscreen="onFullscreen"
>
  ...
</TabView>
```

When toggled, the `TabView` gets `position: fixed; inset: 0; z-index: 40` to fill the viewport. Access the state programmatically:

```ts
const tabViewRef = ref()

tabViewRef.value.fullscreen.isFullscreen.value  // boolean
tabViewRef.value.fullscreen.toggle()
tabViewRef.value.fullscreen.exit()
```

---

## 13. Headless Usage

Use only the composables with your own markup:

```vue
<script setup lang="ts">
import { useTabView } from '@koding/vue-tabs'

const tv = useTabView({
  paneData: [
    { title: 'Dashboard' },
    { title: 'Analytics' },
    { title: 'Settings' },
  ],
})
</script>

<template>
  <nav class="flex gap-2 border-b border-gray-700 pb-2">
    <button
      v-for="handle in tv.handles.value"
      :key="handle.paneId"
      class="px-3 py-1 rounded text-sm"
      :class="handle.isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'"
      @click="tv.showPane(handle.paneId)"
    >
      {{ handle.title }}
    </button>
  </nav>

  <div class="mt-4">
    <div
      v-for="pane in tv.panes.value"
      :key="pane.id"
      v-show="pane.isActive"
    >
      <component :is="getComponentForPane(pane)" />
    </div>
  </div>
</template>
```

No Tailwind preset needed. No pre-styled components. Full control.

---

## 14. Listening to Events

The composable exposes a typed event system:

```ts
const tv = useTabView()

// Subscribe
const handler = (pane) => console.log('Added:', pane.title)
tv.on('PaneAdded', handler)

// Unsubscribe
tv.off('PaneAdded', handler)

// Available events:
tv.on('PaneAdded', (pane) => { })
tv.on('PaneRemoved', (pane) => { })
tv.on('PaneDidShow', (pane) => { })
tv.on('TabsSorted', (handles) => { })
tv.on('PaneRemovedByUserAction', (pane) => { })
tv.on('AllTabsClosed', () => { })
tv.on('PlusHandleClicked', () => { })
tv.on('CloseHandleClicked', () => { })
tv.on('FullscreenHandleClicked', () => { })
```

The `TabView` component also re-emits these as standard Vue events (`@pane-added`, `@pane-removed`, etc.).

---

## 15. Customizing Slots

`TabView` provides four named slots for full customization:

### Custom Tab Bar

```vue
<TabView :tab-view="tv">
  <template #bar="{ handles, activePaneId }">
    <div class="flex bg-black">
      <div
        v-for="h in handles"
        :key="h.paneId"
        class="px-4 py-2 cursor-pointer"
        :class="h.isActive ? 'bg-gray-800 text-white' : 'text-gray-500'"
        @click="tv.showPane(h.paneId)"
      >
        {{ h.title }}
      </div>
    </div>
  </template>

  <template #pane="{ pane }">
    <div>{{ pane.title }}</div>
  </template>
</TabView>
```

### Custom Save Prompt

```vue
<TabView :tab-view="tv">
  <template #save-prompt="{ savePrompt }">
    <MyDialog
      v-if="savePrompt.state.value"
      :title="savePrompt.state.value.title"
      @save="savePrompt.save()"
      @discard="savePrompt.discard()"
      @cancel="savePrompt.cancel()"
    />
  </template>
</TabView>
```

### Custom Context Menu

```vue
<TabView :tab-view="tv">
  <template #context-menu="{ contextMenu }">
    <MyMenu
      v-if="contextMenu.isOpen.value"
      :position="contextMenu.position.value"
      :items="contextMenu.items.value"
      @close="contextMenu.close()"
    />
  </template>
</TabView>
```
