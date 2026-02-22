<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { TabHandleState } from '../types/tab'
import TabHandle from './TabHandle.vue'
import TabHandleMoveNav from './TabHandleMoveNav.vue'
import PlusButton from './PlusButton.vue'
import GeneralHandles from './GeneralHandles.vue'
import CloseButton from './CloseButton.vue'
import FullscreenButton from './FullscreenButton.vue'

const props = defineProps<{
  handles: TabHandleState[]
  handleWidths?: Map<string, number>
  hideCloseIcons?: boolean
  hidden?: boolean
  showMoveNav?: boolean
  moveNavVisible?: boolean
  showPlusButton?: boolean
  showCloseButton?: boolean
  showFullscreenButton?: boolean
  isFullscreen?: boolean
  editingPaneId?: string | null
  editValue?: string
}>()

const emit = defineEmits<{
  handleClick: [paneId: string]
  handleClose: [paneId: string]
  handleDragStart: [event: DragEvent, handle: TabHandleState]
  handleDragEnd: [event: DragEvent]
  handleDblClick: [paneId: string]
  handleContextMenu: [event: MouseEvent, paneId: string]
  'rename:confirm': []
  'rename:cancel': []
  'rename:update': [value: string]
  plus: []
  close: []
  fullscreen: []
  moveLeft: []
  moveRight: []
  dragover: [event: DragEvent]
  drop: [event: DragEvent]
  containerResize: [width: number]
}>()

const containerRef = ref<HTMLElement | null>(null)
const tabsRef = ref<HTMLElement | null>(null)
let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  if (containerRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        emit('containerResize', entry.contentRect.width)
      }
    })
    resizeObserver.observe(containerRef.value)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})

defineExpose({
  containerEl: containerRef,
  tabsEl: tabsRef,
})
</script>

<template>
  <div
    v-if="!hidden"
    ref="containerRef"
    class="group/bar flex items-center bg-header-bg h-tab-h flex-shrink-0 overflow-hidden"
    @dragover.prevent="emit('dragover', $event)"
    @drop="emit('drop', $event)"
  >
    <TabHandleMoveNav
      v-if="showMoveNav"
      :is-visible="moveNavVisible ?? false"
      @move-left="emit('moveLeft')"
      @move-right="emit('moveRight')"
    />

    <div
      ref="tabsRef"
      class="flex items-center flex-1 overflow-hidden transition-all duration-fast"
    >
      <TabHandle
        v-for="handle in handles"
        :key="handle.paneId"
        :handle="handle"
        :width="handleWidths?.get(handle.paneId)"
        :hide-close-icon="hideCloseIcons"
        :edit-value="editingPaneId === handle.paneId ? editValue : undefined"
        @click="emit('handleClick', $event)"
        @close="emit('handleClose', $event)"
        @dragstart="emit('handleDragStart', $event, handle)"
        @dragend="emit('handleDragEnd', $event)"
        @dblclick="emit('handleDblClick', $event)"
        @contextmenu="emit('handleContextMenu', $event, handle.paneId)"
        @rename:confirm="emit('rename:confirm')"
        @rename:cancel="emit('rename:cancel')"
        @rename:update="emit('rename:update', $event)"
      />

      <PlusButton
        v-if="showPlusButton"
        @click="emit('plus')"
      />
    </div>

    <GeneralHandles>
      <CloseButton
        v-if="showCloseButton"
        @close="emit('close')"
      />
      <FullscreenButton
        v-if="showFullscreenButton"
        :is-fullscreen="isFullscreen ?? false"
        @toggle="emit('fullscreen')"
      />
    </GeneralHandles>
  </div>
</template>
