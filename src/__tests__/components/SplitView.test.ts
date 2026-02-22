import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SplitView from '../../components/SplitView.vue'
import type { SplitPanelState } from '../../types/split'

describe('SplitView', () => {
  it('renders a single leaf panel', () => {
    const panel: SplitPanelState = {
      id: 'root',
      ratio: 1,
      tabViewId: 'tv-1',
    }

    const wrapper = mount(SplitView, {
      props: { panel },
      slots: { default: '<div class="leaf-content">Content</div>' },
    })
    expect(wrapper.find('.leaf-content').exists()).toBe(true)
  })

  it('renders split panels with divider', () => {
    const panel: SplitPanelState = {
      id: 'root',
      ratio: 1,
      direction: 'horizontal',
      children: [
        { id: 'left', ratio: 0.5, tabViewId: 'tv-1' },
        { id: 'right', ratio: 0.5, tabViewId: 'tv-2' },
      ],
    }

    const wrapper = mount(SplitView, {
      props: { panel },
    })
    // Should render SplitDivider between children
    expect(wrapper.findComponent({ name: 'SplitDivider' }).exists()).toBe(true)
  })

  it('applies horizontal direction', () => {
    const panel: SplitPanelState = {
      id: 'root',
      ratio: 1,
      direction: 'horizontal',
      children: [
        { id: 'left', ratio: 0.5, tabViewId: 'tv-1' },
        { id: 'right', ratio: 0.5, tabViewId: 'tv-2' },
      ],
    }

    const wrapper = mount(SplitView, {
      props: { panel },
    })
    expect(wrapper.find('.flex-row').exists()).toBe(true)
  })

  it('applies vertical direction', () => {
    const panel: SplitPanelState = {
      id: 'root',
      ratio: 1,
      direction: 'vertical',
      children: [
        { id: 'top', ratio: 0.5, tabViewId: 'tv-1' },
        { id: 'bottom', ratio: 0.5, tabViewId: 'tv-2' },
      ],
    }

    const wrapper = mount(SplitView, {
      props: { panel },
    })
    expect(wrapper.find('.flex-col').exists()).toBe(true)
  })
})
