<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { getExtensionIndex } from '../utils/filename'

const props = defineProps<{
  modelValue: string
  originalTitle: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  confirm: []
  cancel: []
}>()

const inputRef = ref<HTMLInputElement | null>(null)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    emit('confirm')
  } else if (event.key === 'Escape') {
    emit('cancel')
  }
}

onMounted(async () => {
  await nextTick()
  if (inputRef.value) {
    inputRef.value.focus()
    const extIndex = getExtensionIndex(props.originalTitle)
    const end = extIndex > 0 ? extIndex : props.originalTitle.length
    inputRef.value.setSelectionRange(0, end)
  }
})
</script>

<template>
  <input
    ref="inputRef"
    type="text"
    class="w-full h-full bg-input-bg border border-input-border text-input-text text-xs px-1 outline-none rounded-none"
    :value="modelValue"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    @keydown="onKeydown"
    @blur="emit('confirm')"
  />
</template>
