<script setup lang="ts">
import type { SplitDropZone } from '../types/split'
import SplitRegionHandler from './SplitRegionHandler.vue'

defineEmits<{
  zoneEnter: [zone: SplitDropZone]
  zoneLeave: []
  zoneDrop: [zone: SplitDropZone]
}>()

const zones: SplitDropZone[] = ['top', 'bottom', 'left', 'right']
</script>

<template>
  <div class="absolute inset-0 z-10 pointer-events-auto">
    <SplitRegionHandler
      v-for="zone in zones"
      :key="zone"
      :zone="zone"
      @enter="$emit('zoneEnter', zone)"
      @leave="$emit('zoneLeave')"
      @drop="$emit('zoneDrop', zone)"
    />
  </div>
</template>
