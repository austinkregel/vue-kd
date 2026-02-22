<script setup lang="ts">
import { ref, provide, toRaw } from 'vue'
import { useTabView, type UseTabViewOptions, type UseTabViewReturn } from '../composables/useTabView'
import { useTabRename } from '../composables/useTabRename'
import { useContextMenu, type ContextMenuItem } from '../composables/useContextMenu'
import { useSavePrompt } from '../composables/useSavePrompt'
import { useFullscreen } from '../composables/useFullscreen'
import type { TabPaneState, TabHandleState } from '../types/tab'
import TabBar from './TabBar.vue'
import TabPane from './TabPane.vue'
import ContextMenu from './ContextMenu.vue'
import SavePromptModal from './SavePromptModal.vue'

const props = withDefaults(defineProps<{
  tabView?: UseTabViewReturn
  options?: UseTabViewOptions
  showPlusButton?: boolean
  showCloseButton?: boolean
  showFullscreenButton?: boolean
  showMoveNav?: boolean
  detachable?: boolean
}>(), {
  showPlusButton: true,
  showCloseButton: false,
  showFullscreenButton: false,
  showMoveNav: false,
  detachable: true,
})

const emit = defineEmits<{
  plus: []
  close: []
  fullscreen: []
  paneAdded: [pane: TabPaneState]
  paneRemoved: [pane: TabPaneState]
  paneDidShow: [pane: TabPaneState]
  tabsSorted: [handles: TabHandleState[]]
  rename: [paneId: string, newTitle: string]
  contextMenu: [event: MouseEvent, paneId: string]
}>()

const tv = props.tabView ?? useTabView(props.options ?? {})
const rename = useTabRename()
const contextMenu = useContextMenu()
const savePrompt = useSavePrompt()
const fullscreen = useFullscreen()

// Wire up events
tv.on('PaneAdded', (pane) => emit('paneAdded', pane))
tv.on('PaneRemoved', (pane) => emit('paneRemoved', pane))
tv.on('PaneDidShow', (pane) => emit('paneDidShow', pane))
tv.on('TabsSorted', (handles) => emit('tabsSorted', handles))

function onHandleClick(paneId: string) {
  tv.handleClicked(paneId)
}

function onHandleClose(paneId: string) {
  const pane = tv.getPaneById(paneId)
  if (pane?.options.dirty) {
    savePrompt.prompt(paneId, pane.title, pane.options.watchers).then((result) => {
      if (result === 'save') {
        // Emit save event, then close
        tv.handleCloseAction(paneId)
      } else if (result === 'discard') {
        tv.handleCloseAction(paneId)
      }
      // cancel: do nothing
    })
  } else {
    tv.handleCloseAction(paneId)
  }
}

function onHandleDblClick(paneId: string) {
  const handle = tv.getHandleByPane(paneId)
  if (handle && handle.editable) {
    if (rename.startEditing(paneId, handle.title)) {
      handle.isEditing = true
    }
  }
}

function onRenameConfirm() {
  const result = rename.confirmEditing()
  if (result) {
    tv.setPaneTitle(result.paneId, result.newTitle)
    const handle = tv.getHandleByPane(result.paneId)
    if (handle) handle.isEditing = false
    emit('rename', result.paneId, result.newTitle)
  } else {
    onRenameCancel()
  }
}

function onRenameCancel() {
  const paneId = rename.editingPaneId.value
  if (paneId) {
    const handle = tv.getHandleByPane(paneId)
    if (handle) handle.isEditing = false
  }
  rename.cancelEditing()
}

function onContextMenu(event: MouseEvent, paneId: string) {
  emit('contextMenu', event, paneId)
}

function onContainerResize(width: number) {
  tv.setContainerWidth(width)
}

function onPlus() {
  emit('plus')
  tv.emit('PlusHandleClicked')
}

function onClose() {
  emit('close')
  tv.emit('CloseHandleClicked')
}

function onFullscreen() {
  fullscreen.toggle()
  emit('fullscreen')
  tv.emit('FullscreenHandleClicked')
}

provide('tabView', tv)

defineExpose({
  tabView: tv,
  rename,
  contextMenu,
  savePrompt,
  fullscreen,
})
</script>

<template>
  <div
    class="flex flex-col h-full bg-panel-bg"
    :class="{ 'fixed inset-0 z-40': fullscreen.isFullscreen.value }"
  >
    <slot name="bar" :handles="tv.handles.value" :active-pane-id="tv.activePaneId.value">
      <TabBar
        :handles="tv.handles.value"
        :handle-widths="tv.handleWidths.value"
        :hide-close-icons="tv.handleCloseIconsHidden.value"
        :hidden="tv.handleContainerHidden.value"
        :show-plus-button="showPlusButton"
        :show-close-button="showCloseButton"
        :show-fullscreen-button="showFullscreenButton"
        :show-move-nav="showMoveNav"
        :is-fullscreen="fullscreen.isFullscreen.value"
        :editing-pane-id="rename.editingPaneId.value"
        :edit-value="rename.editValue.value"
        @handle-click="onHandleClick"
        @handle-close="onHandleClose"
        @handle-dbl-click="onHandleDblClick"
        @handle-context-menu="onContextMenu"
        @rename:confirm="onRenameConfirm"
        @rename:cancel="onRenameCancel"
        @rename:update="rename.editValue.value = $event"
        @plus="onPlus"
        @close="onClose"
        @fullscreen="onFullscreen"
        @container-resize="onContainerResize"
      />
    </slot>

    <div class="flex-1 relative overflow-hidden">
      <TabPane
        v-for="pane in tv.panes.value"
        :key="pane.id"
        :pane="pane"
        :detachable="detachable"
      >
        <slot name="pane" :pane="pane" />
      </TabPane>
    </div>

    <slot name="context-menu" :context-menu="contextMenu">
      <ContextMenu
        v-if="contextMenu.isOpen.value"
        :items="contextMenu.items.value"
        :position="contextMenu.position.value"
        @close="contextMenu.close()"
      />
    </slot>

    <slot name="save-prompt" :save-prompt="savePrompt">
      <SavePromptModal
        v-if="savePrompt.state.value"
        :title="savePrompt.state.value.title"
        :watchers="savePrompt.state.value.watchers"
        @save="savePrompt.save()"
        @discard="savePrompt.discard()"
        @cancel="savePrompt.cancel()"
      />
    </slot>
  </div>
</template>
