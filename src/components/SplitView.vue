<script setup lang="ts">
import type { SplitPanelState, SplitDropZone } from '../types/split'
import SplitDivider from './SplitDivider.vue'

const props = defineProps<{
  panel: SplitPanelState
  minPanelSize?: number
}>()

const emit = defineEmits<{
  resize: [panelId: string, delta: number, containerSize: number]
  split: [panelId: string, zone: SplitDropZone]
  merge: [panelId: string]
}>()

function onResize(childIndex: number, delta: number) {
  if (!props.panel.children) return
  const child = props.panel.children[childIndex]
  // Propagate resize up with container context
  emit('resize', child.id, delta, 0)
}
</script>

<template>
  <div
    class="flex h-full w-full"
    :class="panel.direction === 'vertical' ? 'flex-col' : 'flex-row'"
  >
    <template v-if="panel.children">
      <template v-for="(child, index) in panel.children" :key="child.id">
        <div
          class="overflow-hidden"
          :style="{
            flex: `${child.ratio} 1 0%`,
            minWidth: panel.direction === 'horizontal' ? `${minPanelSize ?? 50}px` : undefined,
            minHeight: panel.direction === 'vertical' ? `${minPanelSize ?? 50}px` : undefined,
          }"
        >
          <SplitView
            :panel="child"
            :min-panel-size="minPanelSize"
            @resize="emit('resize', $event, 0, 0)"
            @split="emit('split', $event, 'right')"
            @merge="emit('merge', $event)"
          />
        </div>
        <SplitDivider
          v-if="index < panel.children.length - 1"
          :direction="panel.direction ?? 'horizontal'"
          @resize="onResize(index, $event)"
        />
      </template>
    </template>
    <template v-else>
      <slot :panel="panel" :tab-view-id="panel.tabViewId" />
    </template>
  </div>
</template>
