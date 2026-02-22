<script setup lang="ts">
defineProps<{
  isVisible: boolean
}>()

defineEmits<{
  moveLeft: []
  moveRight: []
}>()
</script>

<template>
  <div
    v-if="isVisible"
    class="flex items-center gap-0.5 flex-shrink-0"
  >
    <button
      class="flex items-center justify-center w-[20px] h-[20px] text-tab-inactive hover:text-tab-active bg-transparent border-none cursor-pointer transition-colors duration-fast"
      title="Scroll left"
      @click="$emit('moveLeft')"
    >
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path d="M5.5 1L2.5 4l3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <button
      class="flex items-center justify-center w-[20px] h-[20px] text-tab-inactive hover:text-tab-active bg-transparent border-none cursor-pointer transition-colors duration-fast"
      title="Scroll right"
      @click="$emit('moveRight')"
    >
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path d="M2.5 1l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </div>
</template>
