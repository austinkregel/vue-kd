<script setup lang="ts">
import { ref } from 'vue'
import type { SplitDirection } from '../types/split'

const props = defineProps<{
  direction: SplitDirection
}>()

const emit = defineEmits<{
  resize: [delta: number]
  resizeStart: []
  resizeEnd: []
}>()

const isDragging = ref(false)
let startPos = 0

function onMouseDown(event: MouseEvent) {
  event.preventDefault()
  isDragging.value = true
  startPos = props.direction === 'horizontal' ? event.clientX : event.clientY
  emit('resizeStart')

  const onMouseMove = (e: MouseEvent) => {
    const current = props.direction === 'horizontal' ? e.clientX : e.clientY
    const delta = current - startPos
    startPos = current
    emit('resize', delta)
  }

  const onMouseUp = () => {
    isDragging.value = false
    emit('resizeEnd')
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
  }

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}
</script>

<template>
  <div
    class="flex-shrink-0 bg-header-bg hover:bg-accent transition-colors duration-fast"
    :class="[
      direction === 'horizontal'
        ? 'w-[2px] cursor-col-resize'
        : 'h-[2px] cursor-row-resize',
      { 'bg-accent': isDragging },
    ]"
    @mousedown="onMouseDown"
  />
</template>
