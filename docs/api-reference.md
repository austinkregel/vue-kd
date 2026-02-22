# API Reference

Quick-reference for all exports from `@koding/vue-tabs`.

---

## Composables

### `useTabView(options?)`

Core tab state management.

**Options:** `UseTabViewOptions`

| Option | Type | Default |
|--------|------|---------|
| `paneData` | `TabPaneOptions[]` | `undefined` |
| `sortable` | `boolean` | `false` |
| `resizeTabHandles` | `boolean` | `false` |
| `maxHandleWidth` | `number` | `128` |
| `minHandleWidth` | `number` | `30` |
| `lastTabHandleMargin` | `number` | `0` |
| `hideHandleContainer` | `boolean` | `false` |
| `hideHandleCloseIcons` | `boolean` | `false` |
| `enableMoveTabHandle` | `boolean` | `false` |
| `detachPanes` | `boolean` | `true` |
| `closeOnAllEmpty` | `boolean` | `false` |

**Returns:** `UseTabViewReturn`

| Member | Type | Description |
|--------|------|-------------|
| `panes` | `Ref<TabPaneState[]>` | All panes |
| `handles` | `Ref<TabHandleState[]>` | All handles |
| `activePaneId` | `Ref<string \| null>` | Active pane ID |
| `activePane` | `Computed<TabPaneState \| null>` | Active pane |
| `visibleHandles` | `Computed<TabHandleState[]>` | Non-hidden handles |
| `handleContainerHidden` | `Ref<boolean>` | Tab bar hidden |
| `handleCloseIconsHidden` | `Ref<boolean>` | Close icons hidden |
| `handleWidths` | `Ref<Map<string, number>>` | Handle widths |
| `containerWidth` | `Ref<number>` | Container width |
| `addPane(opts, activate?)` | `→ TabPaneState` | Add pane |
| `removePane(id, opts?)` | `→ TabPaneState \| null` | Remove pane |
| `removePaneByName(name)` | `→ TabPaneState \| null` | Remove by name |
| `createPanes(data[])` | `→ void` | Batch create |
| `showPane(id)` | `→ void` | Activate pane |
| `showPaneByIndex(i)` | `→ void` | Activate by index |
| `showPaneByName(name)` | `→ void` | Activate by name |
| `showNextPane()` | `→ void` | Next (wraps) |
| `showPreviousPane()` | `→ void` | Previous (wraps) |
| `hideAllPanes()` | `→ void` | Deactivate all |
| `getActivePaneIndex()` | `→ number` | Active index |
| `getPaneByName(name)` | `→ TabPaneState \| null` | Query by name |
| `getPaneById(id)` | `→ TabPaneState \| null` | Query by ID |
| `getPaneByIndex(i)` | `→ TabPaneState \| null` | Query by index |
| `getPaneIndex(id)` | `→ number` | Get pane index |
| `getHandleByIndex(i)` | `→ TabHandleState \| null` | Handle by index |
| `getHandleByPane(id)` | `→ TabHandleState \| null` | Handle by pane ID |
| `checkPaneExistenceById(id)` | `→ boolean` | Existence check |
| `setPaneTitle(id, title)` | `→ void` | Update title |
| `hideCloseIcon(id)` | `→ void` | Hide close for pane |
| `hideHandleContainer()` | `→ void` | Hide tab bar |
| `showHandleContainer()` | `→ void` | Show tab bar |
| `toggleHandleContainer()` | `→ void` | Toggle tab bar |
| `hideHandleCloseIcons()` | `→ void` | Hide all close icons |
| `showHandleCloseIcons()` | `→ void` | Show all close icons |
| `resizeTabHandles()` | `→ void` | Recalculate widths |
| `setContainerWidth(w)` | `→ void` | Set container width |
| `handleClicked(paneId)` | `→ void` | Tab click handler |
| `handleCloseAction(id)` | `→ TabPaneState \| null` | Close + emit event |
| `reorderPanes(from, to)` | `→ void` | Reorder tabs |
| `on(event, callback)` | `→ void` | Subscribe |
| `off(event, callback)` | `→ void` | Unsubscribe |
| `emit(event, ...args)` | `→ void` | Emit event |

---

### `useTabViewWithForms(options?)`

Extends `useTabView` for form wizards.

**Additional options:**

| Option | Type | Default |
|--------|------|---------|
| `forms` | `FormTabData[]` | `undefined` |
| `navigable` | `boolean` | `true` |
| `goToNextFormOnSubmit` | `boolean` | `true` |

**Additional returns** (on top of `UseTabViewReturn`):

| Member | Type |
|--------|------|
| `formData` | `Ref<Map<string, Record<string, unknown>>>` |
| `createTab(form, index?)` | `→ string` |
| `createTabs(forms[])` | `→ void` |
| `setFieldValue(paneId, field, value)` | `→ void` |
| `getFormData(paneId)` | `→ Record<string, unknown> \| null` |
| `getFinalData()` | `→ Record<string, unknown>` |
| `goToNextForm()` | `→ void` |
| `goToPreviousForm()` | `→ void` |
| `submitCurrentForm()` | `→ void` |
| `isFirstForm` | `Computed<boolean>` |
| `isLastForm` | `Computed<boolean>` |

---

### `useTabHandleMoveNav(options)`

Overflow scroll for tab handles.

| Option | Type |
|--------|------|
| `containerRef` | `() => HTMLElement \| null` |
| `tabsRef` | `() => HTMLElement \| null` |

| Returns | Type |
|---------|------|
| `isVisible` | `Ref<boolean>` |
| `currentOffset` | `Ref<number>` |
| `move(dir)` | `dir: 'left' \| 'right' \| 'initial'` |
| `checkOverflow()` | `→ void` |
| `onWindowResize()` | `→ void` |

---

### `useSplitView(options?)`

Recursive split panel tree.

| Option | Type | Default |
|--------|------|---------|
| `minPanelSize` | `number` | `50` |
| `initialLayout` | `SplitPanelState` | auto-generated |

| Returns | Type |
|---------|------|
| `root` | `Ref<SplitPanelState>` |
| `allPanels` | `Computed<SplitPanelState[]>` |
| `leafPanels` | `Computed<SplitPanelState[]>` |
| `findPanel(id)` | `→ SplitPanelState \| null` |
| `findParent(id)` | `→ SplitPanelState \| null` |
| `splitPanel(id, zone)` | `→ SplitPanelState \| null` |
| `mergePanel(id)` | `→ void` |
| `resizePanel(id, ratio)` | `→ void` |
| `snapshot()` | `→ LayoutSnapshot` |
| `restore(snapshot)` | `→ void` |

---

### `useDragDrop(options)`

Tab drag-and-drop. Requires `provideDragState()` at root.

| Option | Type |
|--------|------|
| `tabViewId` | `string` |
| `onReorder?` | `(from: number, to: number) => void` |
| `onCrossMove?` | `(paneId: string, sourceId: string, targetIndex: number) => void` |
| `onSplitDrop?` | `(paneId: string, sourceId: string, zone: SplitDropZone) => void` |

| Returns | Type |
|---------|------|
| `dragState` | `DragState` |
| `handleDragStart(e, handle, index)` | `→ void` |
| `handleDragEnd()` | `→ void` |
| `handleDragOver(e, elements[])` | `→ void` |
| `handleDrop(e)` | `→ void` |
| `handleSplitZoneEnter(zone)` | `→ void` |
| `handleSplitZoneLeave()` | `→ void` |

**Helpers:**

| Function | Description |
|----------|-------------|
| `provideDragState()` | Call once at root. Returns `DragState`. |
| `useDragState()` | Inject drag state in descendants. |
| `DRAG_STATE_KEY` | InjectionKey for manual provide/inject. |

---

### `useTabRename()`

| Returns | Type |
|---------|------|
| `isEditing` | `Ref<boolean>` |
| `editingPaneId` | `Ref<string \| null>` |
| `editValue` | `Ref<string>` |
| `originalValue` | `Ref<string>` |
| `startEditing(paneId, title, tabWidth?)` | `→ boolean` |
| `getSelectionRange(title)` | `→ { start, end }` |
| `confirmEditing()` | `→ { paneId, newTitle } \| null` |
| `cancelEditing()` | `→ void` |

---

### `useContextMenu()`

| Returns | Type |
|---------|------|
| `isOpen` | `Ref<boolean>` |
| `position` | `Ref<{ x, y }>` |
| `items` | `Ref<ContextMenuItem[]>` |
| `targetPaneId` | `Ref<string \| null>` |
| `open(event, paneId, items[])` | `→ void` |
| `close()` | `→ void` |

---

### `useSavePrompt()`

| Returns | Type |
|---------|------|
| `state` | `Ref<SavePromptState \| null>` |
| `prompt(paneId, title, watchers?)` | `→ Promise<SavePromptResult>` |
| `respond(result)` | `→ void` |
| `save()` | `→ void` |
| `discard()` | `→ void` |
| `cancel()` | `→ void` |

`SavePromptResult` = `'save' | 'discard' | 'cancel'`

---

### `useFullscreen()`

| Returns | Type |
|---------|------|
| `isFullscreen` | `Ref<boolean>` |
| `toggle()` | `→ void` |
| `enter()` | `→ void` |
| `exit()` | `→ void` |

---

### `useScrollPreservation()`

| Returns | Type |
|---------|------|
| `scrollPositions` | `Ref<Map<string, { x, y }>>` |
| `save(paneId, element)` | `→ void` |
| `restore(paneId, element)` | `→ void` |
| `get(paneId)` | `→ { x, y }` |
| `clear(paneId)` | `→ void` |

---

## Components

### `<TabView>`

| Prop | Type | Default |
|------|------|---------|
| `tabView` | `UseTabViewReturn` | creates internal |
| `options` | `UseTabViewOptions` | `{}` |
| `showPlusButton` | `boolean` | `true` |
| `showCloseButton` | `boolean` | `false` |
| `showFullscreenButton` | `boolean` | `false` |
| `showMoveNav` | `boolean` | `false` |
| `detachable` | `boolean` | `true` |

| Event | Payload |
|-------|---------|
| `plus` | — |
| `close` | — |
| `fullscreen` | — |
| `paneAdded` | `TabPaneState` |
| `paneRemoved` | `TabPaneState` |
| `paneDidShow` | `TabPaneState` |
| `tabsSorted` | `TabHandleState[]` |
| `rename` | `paneId: string, newTitle: string` |
| `contextMenu` | `event: MouseEvent, paneId: string` |

| Slot | Props |
|------|-------|
| `bar` | `{ handles, activePaneId }` |
| `pane` | `{ pane }` |
| `context-menu` | `{ contextMenu }` |
| `save-prompt` | `{ savePrompt }` |

| Exposed | Type |
|---------|------|
| `tabView` | `UseTabViewReturn` |
| `rename` | `ReturnType<typeof useTabRename>` |
| `contextMenu` | `ContextMenuState` |
| `savePrompt` | `ReturnType<typeof useSavePrompt>` |
| `fullscreen` | `ReturnType<typeof useFullscreen>` |

---

### `<TabPane>`

| Prop | Type | Default |
|------|------|---------|
| `pane` | `TabPaneState` | required |
| `detachable` | `boolean` | `false` |

| Slot | Props |
|------|-------|
| `default` | — |

| Exposed | Type |
|---------|------|
| `el` | `Ref<HTMLElement \| null>` |

---

### `<TabBar>`

| Prop | Type |
|------|------|
| `handles` | `TabHandleState[]` |
| `handleWidths` | `Map<string, number>` |
| `hideCloseIcons` | `boolean` |
| `hidden` | `boolean` |
| `showMoveNav` | `boolean` |
| `moveNavVisible` | `boolean` |
| `showPlusButton` | `boolean` |
| `showCloseButton` | `boolean` |
| `showFullscreenButton` | `boolean` |
| `isFullscreen` | `boolean` |
| `editingPaneId` | `string \| null` |
| `editValue` | `string` |

Emits: `handleClick`, `handleClose`, `handleDragStart`, `handleDragEnd`, `handleDblClick`, `handleContextMenu`, `rename:confirm`, `rename:cancel`, `rename:update`, `plus`, `close`, `fullscreen`, `moveLeft`, `moveRight`, `dragover`, `drop`, `containerResize`

---

### `<TabHandle>`

| Prop | Type |
|------|------|
| `handle` | `TabHandleState` |
| `width` | `number` |
| `hideCloseIcon` | `boolean` |
| `editValue` | `string` |

Emits: `click`, `close`, `dragstart`, `dragend`, `dblclick`, `contextmenu`, `rename:confirm`, `rename:cancel`, `rename:update`

Exposed: `getWidth()`, `el`

---

### `<TabViewWithForms>`

| Prop | Type |
|------|------|
| `tabView` | `UseTabViewWithFormsReturn` |
| `options` | `UseTabViewWithFormsOptions` |

| Slot | Props |
|------|-------|
| `form` | `{ pane, formData, setField }` |

Exposed: `tabView`, `getFinalData()`

---

### `<SplitView>`

| Prop | Type |
|------|------|
| `panel` | `SplitPanelState` |
| `minPanelSize` | `number` |

Emits: `resize`, `split`, `merge`

| Slot | Props |
|------|-------|
| `default` | `{ panel, tabViewId }` |

---

### `<SplitDivider>`

| Prop | Type |
|------|------|
| `direction` | `SplitDirection` |

Emits: `resize(delta)`, `resizeStart`, `resizeEnd`

---

### `<SplitRegionOverlay>`

Emits: `zoneEnter(zone)`, `zoneLeave`, `zoneDrop(zone)`

### `<SplitRegionHandler>`

Props: `zone: SplitDropZone`. Emits: `enter(zone)`, `leave`, `drop(zone)`

---

### Leaf Components

| Component | Props | Emits |
|-----------|-------|-------|
| `PlusButton` | — | `click` |
| `CloseButton` | — | `close` |
| `FullscreenButton` | `isFullscreen: boolean` | `toggle` |
| `FileTypeIcon` | `type?: string` | — |
| `GeneralHandles` | `isFullscreen?: boolean` | `close`, `fullscreen` |
| `TabHandleInput` | `modelValue`, `originalTitle` | `update:modelValue`, `confirm`, `cancel` |
| `ContextMenu` | `items`, `position` | `close`, `action` |
| `SavePromptModal` | `title`, `watchers?` | `save`, `discard`, `cancel` |
| `TabHandleMoveNav` | `isVisible` | `moveLeft`, `moveRight` |

---

## Types

### `TabPaneOptions`

```ts
{ id?, title, closable?, detachable?, hiddenHandle?, icon?, tooltipPath?,
  dirty?, editable?, hasContextMenu?, readOnly?, watchers?, meta? }
```

### `TabPaneState`

```ts
{ id, title, closable, options, scrollPosition: { x, y }, isActive }
```

### `TabHandleState`

```ts
{ paneId, title, isActive, isFocused, isDragging, isEditing, isHidden,
  closable, editable, hasContextMenu, dirty, sortable, icon?, tooltipPath?, watchers? }
```

### `SplitPanelState`

```ts
{ id, direction?, ratio, children?, tabViewId? }
```

### `LayoutSnapshot`

```ts
{ root: SplitPanelState, timestamp: number }
```

### Event Maps

`TabViewEvents`, `TabPaneEvents`, `TabHandleEvents`, `TabRenameEvents`, `SplitViewEvents`, `AllTabEvents`

---

## Utilities

| Function | Signature | Description |
|----------|-----------|-------------|
| `generateId` | `() → string` | `crypto.randomUUID()` |
| `getExtensionIndex` | `(name: string) → number` | Last dot position, or -1 |
| `trimUntitledFileName` | `(name: string) → string` | Strip "Untitled" patterns |
| `clamp` | `(value, min, max) → number` | Clamp to range |

---

## Theming

### `kodingPreset`

Tailwind CSS preset with dark theme tokens:

**Colors:** `panel-bg`, `header-bg`, `tab-inactive`, `tab-active`, `tab-focused`, `accent`, `input-bg`, `input-border`, `input-text`, `split-region`

**Spacing:** `tab-h` (37px)

**Transitions:** `fast` (177ms), `split` (347ms)

**Sizing:** `max-w-tab` (128px), `min-w-tab` (30px)
