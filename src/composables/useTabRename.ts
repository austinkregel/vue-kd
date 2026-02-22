import { ref } from 'vue'
import { getExtensionIndex } from '../utils/filename'

export function useTabRename() {
  const isEditing = ref(false)
  const editingPaneId = ref<string | null>(null)
  const editValue = ref('')
  const originalValue = ref('')

  function startEditing(paneId: string, title: string, tabWidth?: number): boolean {
    if (tabWidth !== undefined && tabWidth < 100) return false

    editingPaneId.value = paneId
    editValue.value = title
    originalValue.value = title
    isEditing.value = true
    return true
  }

  function getSelectionRange(title: string): { start: number; end: number } {
    const extIndex = getExtensionIndex(title)
    return {
      start: 0,
      end: extIndex > 0 ? extIndex : title.length,
    }
  }

  function confirmEditing(): { paneId: string; newTitle: string } | null {
    if (!isEditing.value || !editingPaneId.value) return null

    const trimmed = editValue.value.trim()
    if (!trimmed || trimmed === originalValue.value) {
      cancelEditing()
      return null
    }

    const result = {
      paneId: editingPaneId.value,
      newTitle: trimmed,
    }

    isEditing.value = false
    editingPaneId.value = null
    editValue.value = ''
    originalValue.value = ''

    return result
  }

  function cancelEditing() {
    isEditing.value = false
    editingPaneId.value = null
    editValue.value = ''
    originalValue.value = ''
  }

  return {
    isEditing,
    editingPaneId,
    editValue,
    originalValue,
    startEditing,
    getSelectionRange,
    confirmEditing,
    cancelEditing,
  }
}
