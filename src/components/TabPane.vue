<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import type { TabPaneState } from '../types/tab'

const props = defineProps<{
  pane: TabPaneState
  detachable?: boolean
}>()

defineEmits<{
  active: [pane: TabPaneState]
  inactive: [pane: TabPaneState]
}>()

const paneRef = ref<HTMLElement | null>(null)
const hasBeenShown = ref(props.pane.isActive)

watch(
  () => props.pane.isActive,
  (isActive, wasActive) => {
    if (isActive) {
      hasBeenShown.value = true
      // Restore scroll position
      if (paneRef.value) {
        paneRef.value.scrollLeft = props.pane.scrollPosition.x
        paneRef.value.scrollTop = props.pane.scrollPosition.y
      }
    } else if (wasActive) {
      // Save scroll position
      if (paneRef.value) {
        props.pane.scrollPosition.x = paneRef.value.scrollLeft
        props.pane.scrollPosition.y = paneRef.value.scrollTop
      }
    }
  },
)

defineExpose({
  el: paneRef,
})
</script>

<template>
  <div
    v-if="detachable ? pane.isActive : hasBeenShown"
    ref="paneRef"
    v-show="pane.isActive"
    class="flex-1 overflow-auto"
    :data-pane-id="pane.id"
  >
    <slot />
  </div>
</template>
