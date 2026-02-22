import { ref, computed } from 'vue'
import type { SplitDirection, SplitDropZone, SplitPanelState, LayoutSnapshot } from '../types/split'
import { generateId } from '../utils/id'
import { clamp } from '../utils/clamp'

export interface UseSplitViewOptions {
  minPanelSize?: number
  initialLayout?: SplitPanelState
}

export function useSplitView(options: UseSplitViewOptions = {}) {
  const { minPanelSize = 50 } = options

  const root = ref<SplitPanelState>(
    options.initialLayout ?? {
      id: generateId(),
      ratio: 1,
      tabViewId: generateId(),
    },
  )

  function findPanel(id: string, node: SplitPanelState = root.value): SplitPanelState | null {
    if (node.id === id) return node
    if (node.children) {
      for (const child of node.children) {
        const found = findPanel(id, child)
        if (found) return found
      }
    }
    return null
  }

  function findParent(
    id: string,
    node: SplitPanelState = root.value,
    parent: SplitPanelState | null = null,
  ): SplitPanelState | null {
    if (node.id === id) return parent
    if (node.children) {
      for (const child of node.children) {
        const found = findParent(id, child, node)
        if (found) return found
      }
    }
    return null
  }

  function splitPanel(panelId: string, zone: SplitDropZone): SplitPanelState | null {
    const panel = findPanel(panelId)
    if (!panel) return null

    const direction: SplitDirection =
      zone === 'left' || zone === 'right' ? 'horizontal' : 'vertical'

    const newPanel: SplitPanelState = {
      id: generateId(),
      ratio: 0.5,
      tabViewId: generateId(),
    }

    const existingPanel: SplitPanelState = {
      id: generateId(),
      ratio: 0.5,
      tabViewId: panel.tabViewId,
    }

    // Clear original panel's tabViewId since it becomes a container
    const originalTabViewId = panel.tabViewId
    delete panel.tabViewId

    panel.direction = direction
    panel.children =
      zone === 'right' || zone === 'bottom'
        ? [existingPanel, newPanel]
        : [newPanel, existingPanel]

    return newPanel
  }

  function mergePanel(panelId: string) {
    const parent = findParent(panelId)
    if (!parent || !parent.children) return

    const remaining = parent.children.find((c) => c.id !== panelId)
    if (!remaining) return

    // Promote remaining child to parent's position
    parent.tabViewId = remaining.tabViewId
    parent.direction = remaining.direction
    parent.children = remaining.children
  }

  function resizePanel(panelId: string, ratio: number) {
    const parent = findParent(panelId)
    if (!parent || !parent.children) return

    const index = parent.children.findIndex((c) => c.id === panelId)
    if (index === -1) return

    const clampedRatio = clamp(ratio, 0.1, 0.9)
    parent.children[index].ratio = clampedRatio

    // Distribute remaining ratio to siblings
    const remaining = 1 - clampedRatio
    const siblings = parent.children.filter((_, i) => i !== index)
    const siblingRatio = remaining / siblings.length
    siblings.forEach((s) => {
      s.ratio = siblingRatio
    })
  }

  function snapshot(): LayoutSnapshot {
    return {
      root: JSON.parse(JSON.stringify(root.value)),
      timestamp: Date.now(),
    }
  }

  function restore(layout: LayoutSnapshot) {
    root.value = JSON.parse(JSON.stringify(layout.root))
  }

  const allPanels = computed((): SplitPanelState[] => {
    const result: SplitPanelState[] = []
    function collect(node: SplitPanelState) {
      result.push(node)
      node.children?.forEach(collect)
    }
    collect(root.value)
    return result
  })

  const leafPanels = computed((): SplitPanelState[] => {
    return allPanels.value.filter((p) => !p.children)
  })

  return {
    root,
    findPanel,
    findParent,
    splitPanel,
    mergePanel,
    resizePanel,
    snapshot,
    restore,
    allPanels,
    leafPanels,
    minPanelSize,
  }
}

export type UseSplitViewReturn = ReturnType<typeof useSplitView>
