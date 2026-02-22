import { ref, onMounted, onUnmounted } from 'vue'

export function useTabHandleMoveNav(options: {
  containerRef: () => HTMLElement | null
  tabsRef: () => HTMLElement | null
}) {
  const isVisible = ref(false)
  const currentOffset = ref(0)

  function getContainerWidth(): number {
    return options.containerRef()?.offsetWidth ?? 0
  }

  function getTabsWidth(): number {
    return options.tabsRef()?.scrollWidth ?? 0
  }

  function checkOverflow() {
    const container = getContainerWidth()
    const tabs = getTabsWidth()
    isVisible.value = tabs > container
  }

  function move(direction: 'left' | 'right' | 'initial') {
    const container = getContainerWidth()
    const tabs = getTabsWidth()

    if (direction === 'initial') {
      currentOffset.value = 0
    } else if (direction === 'left') {
      currentOffset.value = Math.min(currentOffset.value + 50, 0)
    } else if (direction === 'right') {
      const maxOffset = -(tabs - container)
      currentOffset.value = Math.max(currentOffset.value - 50, maxOffset)
    }

    const tabsEl = options.tabsRef()
    if (tabsEl) {
      tabsEl.style.marginLeft = `${currentOffset.value}px`
    }
  }

  function onWindowResize() {
    checkOverflow()
    // Clamp current offset if needed
    const container = getContainerWidth()
    const tabs = getTabsWidth()
    if (tabs <= container) {
      move('initial')
    } else {
      const maxOffset = -(tabs - container)
      if (currentOffset.value < maxOffset) {
        currentOffset.value = maxOffset
        const tabsEl = options.tabsRef()
        if (tabsEl) {
          tabsEl.style.marginLeft = `${currentOffset.value}px`
        }
      }
    }
  }

  let resizeCleanup: (() => void) | null = null

  function setupResizeListener() {
    window.addEventListener('resize', onWindowResize)
    resizeCleanup = () => window.removeEventListener('resize', onWindowResize)
  }

  function teardownResizeListener() {
    resizeCleanup?.()
    resizeCleanup = null
  }

  onMounted(() => {
    setupResizeListener()
    checkOverflow()
  })

  onUnmounted(() => {
    teardownResizeListener()
  })

  return {
    isVisible,
    currentOffset,
    move,
    checkOverflow,
    onWindowResize,
  }
}
