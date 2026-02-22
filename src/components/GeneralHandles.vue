<script setup lang="ts">
defineProps<{
  isFullscreen?: boolean
}>()

defineEmits<{
  close: []
  fullscreen: []
}>()
</script>

<template>
  <div class="flex items-center gap-1 opacity-0 group-hover/bar:opacity-100 transition-opacity duration-fast">
    <slot />
  </div>
</template>
