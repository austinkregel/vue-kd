<script setup lang="ts">
import { ref, computed } from 'vue'
import type { TabHandleState } from '../types/tab'
import CloseButton from './CloseButton.vue'
import FileTypeIcon from './FileTypeIcon.vue'
import TabHandleInput from './TabHandleInput.vue'

const props = defineProps<{
  handle: TabHandleState
  width?: number
  hideCloseIcon?: boolean
  editValue?: string
}>()

const emit = defineEmits<{
  click: [paneId: string]
  close: [paneId: string]
  dragstart: [event: DragEvent, handle: TabHandleState]
  dragend: [event: DragEvent]
  dblclick: [paneId: string]
  contextmenu: [event: MouseEvent, paneId: string]
  'rename:confirm': []
  'rename:cancel': []
  'rename:update': [value: string]
}>()

const handleRef = ref<HTMLElement | null>(null)

const classes = computed(() => [
  'group/handle relative flex items-center h-tab-h px-2 cursor-pointer select-none transition-colors duration-fast border-r border-r-header-bg',
  {
    'text-tab-active bg-panel-bg': props.handle.isActive,
    'text-tab-inactive bg-header-bg hover:text-tab-active': !props.handle.isActive,
    'hidden': props.handle.isHidden,
    'opacity-50': props.handle.isDragging,
    'text-tab-focused': props.handle.isFocused,
  },
])

const style = computed(() => {
  const s: Record<string, string> = {}
  if (props.width) {
    s.width = `${props.width}px`
    s.maxWidth = `${props.width}px`
  } else {
    s.maxWidth = '128px'
    s.minWidth = '30px'
  }
  return s
})

function getWidth(): number {
  return handleRef.value?.offsetWidth ?? 0
}

function onClick() {
  emit('click', props.handle.paneId)
}

function onClose() {
  emit('close', props.handle.paneId)
}

function onDragStart(event: DragEvent) {
  if (!props.handle.sortable) return
  emit('dragstart', event, props.handle)
}

function onDragEnd(event: DragEvent) {
  emit('dragend', event)
}

function onDblClick() {
  if (props.handle.editable) {
    emit('dblclick', props.handle.paneId)
  }
}

function onContextMenu(event: MouseEvent) {
  if (props.handle.hasContextMenu) {
    emit('contextmenu', event, props.handle.paneId)
  }
}

defineExpose({
  getWidth,
  el: handleRef,
})
</script>

<template>
  <div
    ref="handleRef"
    :class="classes"
    :style="style"
    :draggable="handle.sortable"
    :title="handle.tooltipPath ?? handle.title"
    @click="onClick"
    @dblclick="onDblClick"
    @contextmenu="onContextMenu"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <FileTypeIcon v-if="handle.icon" :type="handle.icon" />

    <TabHandleInput
      v-if="handle.isEditing && editValue !== undefined"
      :model-value="editValue"
      :original-title="handle.title"
      @update:model-value="emit('rename:update', $event)"
      @confirm="emit('rename:confirm')"
      @cancel="emit('rename:cancel')"
    />
    <span v-else class="truncate text-xs leading-none">
      {{ handle.title }}
    </span>

    <span
      v-if="handle.dirty"
      class="w-[6px] h-[6px] rounded-full bg-tab-active ml-1 flex-shrink-0"
    />

    <span
      v-if="handle.watchers && handle.watchers.length > 0"
      class="ml-1 text-[10px] text-accent flex-shrink-0"
    >
      {{ handle.watchers.length }}
    </span>

    <CloseButton
      v-if="handle.closable && !hideCloseIcon"
      class="ml-auto opacity-0 group-hover/handle:opacity-100 flex-shrink-0"
      @close="onClose"
    />
  </div>
</template>
