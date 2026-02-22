<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { ContextMenuItem } from '../composables/useContextMenu'

defineProps<{
  items: ContextMenuItem[]
  position: { x: number; y: number }
}>()

const emit = defineEmits<{
  close: []
  action: [item: ContextMenuItem]
}>()

const menuRef = ref<HTMLElement | null>(null)

function onClickOutside(event: MouseEvent) {
  if (menuRef.value && !menuRef.value.contains(event.target as Node)) {
    emit('close')
  }
}

function handleItemClick(item: ContextMenuItem) {
  if (item.disabled) return
  emit('action', item)
  item.action()
  emit('close')
}

onMounted(() => {
  document.addEventListener('mousedown', onClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', onClickOutside)
})
</script>

<template>
  <div
    ref="menuRef"
    class="fixed z-50 min-w-[140px] bg-header-bg border border-input-border rounded shadow-lg py-1"
    :style="{ left: `${position.x}px`, top: `${position.y}px` }"
  >
    <template v-for="(item, index) in items" :key="index">
      <div
        v-if="item.separator"
        class="h-px bg-input-border my-1"
      />
      <button
        v-else
        class="w-full text-left px-3 py-1.5 text-xs bg-transparent border-none cursor-pointer"
        :class="[
          item.disabled
            ? 'text-tab-inactive cursor-not-allowed'
            : 'text-input-text hover:bg-panel-bg hover:text-tab-active'
        ]"
        :disabled="item.disabled"
        @click="handleItemClick(item)"
      >
        {{ item.label }}
      </button>
    </template>
  </div>
</template>
