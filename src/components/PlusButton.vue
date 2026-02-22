<script setup lang="ts">
defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    class="flex items-center justify-center w-[25px] h-[25px] text-tab-inactive hover:text-tab-active transition-colors duration-fast cursor-pointer bg-transparent border-none"
    title="New Tab"
    @click="$emit('click')"
  >
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  </button>
</template>
