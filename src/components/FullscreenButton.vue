<script setup lang="ts">
defineProps<{
  isFullscreen: boolean
}>()

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <button
    class="flex items-center justify-center w-[20px] h-[20px] text-tab-inactive hover:text-tab-active transition-colors duration-fast cursor-pointer bg-transparent border-none"
    :title="isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'"
    @click.stop="$emit('toggle')"
  >
    <svg v-if="!isFullscreen" width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M1 3.5V1h2.5M6.5 1H9v2.5M9 6.5V9H6.5M3.5 9H1V6.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <svg v-else width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M3.5 1v2.5H1M6.5 3.5H9V1M9 6.5H6.5V9M1 6.5h2.5V9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>
