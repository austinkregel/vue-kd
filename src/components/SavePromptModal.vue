<script setup lang="ts">
defineProps<{
  title: string
  watchers?: string[]
}>()

defineEmits<{
  save: []
  discard: []
  cancel: []
}>()
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div class="bg-panel-bg border border-input-border rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
        <h3 class="text-tab-active text-sm font-medium mb-2">
          Save Changes
        </h3>
        <p class="text-input-text text-xs mb-1">
          Do you want to save the changes you made to <strong class="text-tab-active">{{ title }}</strong>?
        </p>
        <p class="text-tab-inactive text-xs mb-4">
          Your changes will be lost if you don't save them.
        </p>
        <div v-if="watchers && watchers.length > 0" class="mb-4">
          <p class="text-tab-inactive text-xs mb-1">Watchers:</p>
          <div class="flex flex-wrap gap-1">
            <span
              v-for="watcher in watchers"
              :key="watcher"
              class="text-xs bg-header-bg text-input-text px-1.5 py-0.5 rounded"
            >
              {{ watcher }}
            </span>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button
            class="px-3 py-1.5 text-xs bg-transparent border border-input-border text-input-text rounded hover:bg-header-bg cursor-pointer transition-colors duration-fast"
            @click="$emit('cancel')"
          >
            Cancel
          </button>
          <button
            class="px-3 py-1.5 text-xs bg-transparent border border-input-border text-tab-inactive rounded hover:bg-header-bg hover:text-tab-active cursor-pointer transition-colors duration-fast"
            @click="$emit('discard')"
          >
            Don't Save
          </button>
          <button
            class="px-3 py-1.5 text-xs bg-accent border-none text-white rounded hover:opacity-90 cursor-pointer transition-colors duration-fast"
            @click="$emit('save')"
          >
            Save and Close
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
