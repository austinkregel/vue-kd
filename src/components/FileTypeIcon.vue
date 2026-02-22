<script setup lang="ts">
defineProps<{
  type?: 'file' | 'terminal' | 'settings' | string
}>()
</script>

<template>
  <span class="inline-flex items-center justify-center w-[16px] h-[16px] mr-1 flex-shrink-0">
    <svg v-if="type === 'terminal'" width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="2" width="12" height="10" rx="1" stroke="currentColor" stroke-width="1.2" />
      <path d="M3.5 5.5L5.5 7L3.5 8.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M7 9h3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    </svg>
    <svg v-else-if="type === 'settings'" width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="2" stroke="currentColor" stroke-width="1.2" />
      <path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.8 2.8l1.1 1.1M10.1 10.1l1.1 1.1M11.2 2.8l-1.1 1.1M3.9 10.1L2.8 11.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    </svg>
    <svg v-else width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 1.5h5l3 3v8H3v-11z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
      <path d="M8 1.5v3h3" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
    </svg>
  </span>
</template>
