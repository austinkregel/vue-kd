<script setup lang="ts">
import { useTabViewWithForms, type UseTabViewWithFormsOptions, type UseTabViewWithFormsReturn } from '../composables/useTabViewWithForms'
import TabBar from './TabBar.vue'
import TabPane from './TabPane.vue'

const props = withDefaults(defineProps<{
  tabView?: UseTabViewWithFormsReturn
  options?: UseTabViewWithFormsOptions
}>(), {})

const tv = props.tabView ?? useTabViewWithForms(props.options ?? {})

function onHandleClick(paneId: string) {
  tv.handleClicked(paneId)
}

function onContainerResize(width: number) {
  tv.setContainerWidth(width)
}

defineExpose({
  tabView: tv,
  getFinalData: tv.getFinalData,
})
</script>

<template>
  <div class="flex flex-col h-full bg-panel-bg">
    <TabBar
      :handles="tv.handles.value"
      :handle-widths="tv.handleWidths.value"
      :hidden="tv.handleContainerHidden.value || tv.panes.value.length <= 1"
      @handle-click="onHandleClick"
      @container-resize="onContainerResize"
    />

    <div class="flex-1 relative overflow-hidden">
      <TabPane
        v-for="pane in tv.panes.value"
        :key="pane.id"
        :pane="pane"
      >
        <slot name="form" :pane="pane" :form-data="tv.getFormData(pane.id)" :set-field="(name: string, value: unknown) => tv.setFieldValue(pane.id, name, value)" />
      </TabPane>
    </div>

    <div v-if="tv.navigable" class="flex items-center justify-between px-4 py-2 bg-header-bg border-t border-input-border">
      <button
        class="px-3 py-1.5 text-xs bg-transparent border border-input-border text-input-text rounded hover:bg-panel-bg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-fast"
        :disabled="tv.isFirstForm.value"
        @click="tv.goToPreviousForm()"
      >
        Previous
      </button>
      <button
        class="px-3 py-1.5 text-xs bg-accent border-none text-white rounded hover:opacity-90 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-fast"
        @click="tv.submitCurrentForm()"
      >
        {{ tv.isLastForm.value ? 'Finish' : 'Next' }}
      </button>
    </div>
  </div>
</template>
