<script setup lang="ts">
defineEmits<{
  close: []
}>()
</script>

<template>
  <button
    class="flex items-center justify-center w-[20px] h-[20px] text-tab-inactive hover:text-tab-active transition-colors duration-fast cursor-pointer bg-transparent border-none rounded-sm"
    title="Close"
    @click.stop="$emit('close')"
  >
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
      <path d="M1 1l6 6M7 1L1 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  </button>
</template>
