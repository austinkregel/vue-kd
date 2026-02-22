<script setup lang="ts">
import type { SplitDropZone } from '../types/split'

defineProps<{
  zone: SplitDropZone
}>()

const emit = defineEmits<{
  enter: [zone: SplitDropZone]
  leave: []
  drop: [zone: SplitDropZone]
}>()

const positionClasses: Record<SplitDropZone, string> = {
  top: 'top-0 left-0 right-0 h-1/4',
  bottom: 'bottom-0 left-0 right-0 h-1/4',
  left: 'top-0 left-0 bottom-0 w-1/4',
  right: 'top-0 right-0 bottom-0 w-1/4',
}
</script>

<template>
  <div
    class="absolute transition-colors duration-split"
    :class="positionClasses[zone]"
    @dragenter.prevent="emit('enter', zone)"
    @dragleave.prevent="emit('leave')"
    @dragover.prevent
    @drop.prevent="emit('drop', zone)"
  >
    <div class="w-full h-full rounded opacity-0 hover:opacity-100 hover:bg-split-region transition-opacity duration-split" />
  </div>
</template>
