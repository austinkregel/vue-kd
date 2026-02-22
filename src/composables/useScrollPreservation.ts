import { ref } from 'vue'

export function useScrollPreservation() {
  const scrollPositions = ref<Map<string, { x: number; y: number }>>(new Map())

  function save(paneId: string, element: HTMLElement | null) {
    if (!element) return
    scrollPositions.value.set(paneId, {
      x: element.scrollLeft,
      y: element.scrollTop,
    })
  }

  function restore(paneId: string, element: HTMLElement | null) {
    if (!element) return
    const pos = scrollPositions.value.get(paneId)
    if (pos) {
      element.scrollLeft = pos.x
      element.scrollTop = pos.y
    }
  }

  function get(paneId: string): { x: number; y: number } {
    return scrollPositions.value.get(paneId) ?? { x: 0, y: 0 }
  }

  function clear(paneId: string) {
    scrollPositions.value.delete(paneId)
  }

  return {
    scrollPositions,
    save,
    restore,
    get,
    clear,
  }
}
