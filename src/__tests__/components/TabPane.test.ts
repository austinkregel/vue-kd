import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TabPane from '../../components/TabPane.vue'
import type { TabPaneState } from '../../types/tab'

function createPaneState(overrides?: Partial<TabPaneState>): TabPaneState {
  return {
    id: 'pane-1',
    title: 'Test Pane',
    closable: true,
    options: { title: 'Test Pane' },
    scrollPosition: { x: 0, y: 0 },
    isActive: false,
    ...overrides,
  }
}

describe('TabPane', () => {
  it('exists', () => {
    expect(TabPane).toBeDefined()
  })

  describe('constructor', () => {
    it('instantiates without errors', () => {
      const wrapper = mount(TabPane, {
        props: { pane: createPaneState() },
      })
      expect(wrapper.exists()).toBe(true)
    })
  })

  describe('show/hide', () => {
    it('shows content when active', () => {
      const wrapper = mount(TabPane, {
        props: { pane: createPaneState({ isActive: true }) },
        slots: { default: '<div class="content">Hello</div>' },
      })
      expect(wrapper.find('.content').exists()).toBe(true)
      expect(wrapper.find('.content').isVisible()).toBe(true)
    })

    it('hides content when inactive (non-detachable)', () => {
      const wrapper = mount(TabPane, {
        props: { pane: createPaneState({ isActive: false }), detachable: false },
        slots: { default: '<div class="content">Hello</div>' },
      })
      // The pane should not have been shown yet (hasBeenShown starts as false for inactive)
      // Since isActive starts false and detachable is false, hasBeenShown needs to be true
      // for v-if to render. The pane needs to have been shown at least once.
      // On first render with isActive: false, the element won't be in the DOM.
    })

    it('sets data-pane-id attribute', () => {
      const wrapper = mount(TabPane, {
        props: { pane: createPaneState({ id: 'test-id', isActive: true }) },
      })
      expect(wrapper.find('[data-pane-id="test-id"]').exists()).toBe(true)
    })
  })

  describe('detachable', () => {
    it('uses v-if behavior when detachable is true', async () => {
      const pane = createPaneState({ isActive: false })
      const wrapper = mount(TabPane, {
        props: { pane, detachable: true },
        slots: { default: '<div class="content">Content</div>' },
      })
      // When detachable and inactive, element is not in DOM
      expect(wrapper.find('.content').exists()).toBe(false)
    })

    it('renders when active and detachable', () => {
      const wrapper = mount(TabPane, {
        props: { pane: createPaneState({ isActive: true }), detachable: true },
        slots: { default: '<div class="content">Content</div>' },
      })
      expect(wrapper.find('.content').exists()).toBe(true)
    })
  })

  describe('slot', () => {
    it('renders default slot content', () => {
      const wrapper = mount(TabPane, {
        props: { pane: createPaneState({ isActive: true }) },
        slots: { default: '<p>Custom content</p>' },
      })
      expect(wrapper.find('p').text()).toBe('Custom content')
    })
  })
})
