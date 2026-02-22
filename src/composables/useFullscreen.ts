import { ref } from 'vue'

export function useFullscreen() {
  const isFullscreen = ref(false)

  function toggle() {
    isFullscreen.value = !isFullscreen.value
  }

  function enter() {
    isFullscreen.value = true
  }

  function exit() {
    isFullscreen.value = false
  }

  return {
    isFullscreen,
    toggle,
    enter,
    exit,
  }
}
