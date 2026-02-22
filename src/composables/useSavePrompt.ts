import { ref } from 'vue'

export type SavePromptResult = 'save' | 'discard' | 'cancel'

export interface SavePromptState {
  isOpen: boolean
  paneId: string
  title: string
  watchers: string[]
}

export function useSavePrompt() {
  const state = ref<SavePromptState | null>(null)
  let resolvePromise: ((result: SavePromptResult) => void) | null = null

  function prompt(paneId: string, title: string, watchers: string[] = []): Promise<SavePromptResult> {
    return new Promise<SavePromptResult>((resolve) => {
      resolvePromise = resolve
      state.value = {
        isOpen: true,
        paneId,
        title,
        watchers,
      }
    })
  }

  function respond(result: SavePromptResult) {
    if (resolvePromise) {
      resolvePromise(result)
      resolvePromise = null
    }
    state.value = null
  }

  function save() {
    respond('save')
  }

  function discard() {
    respond('discard')
  }

  function cancel() {
    respond('cancel')
  }

  return {
    state,
    prompt,
    respond,
    save,
    discard,
    cancel,
  }
}
