import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TabHandle from '../../components/TabHandle.vue'
import type { TabHandleState } from '../../types/tab'

function createHandle(overrides?: Partial<TabHandleState>): TabHandleState {
  return {
    paneId: 'pane-1',
    title: 'Test Tab',
    isActive: false,
    isFocused: false,
    isDragging: false,
    isEditing: false,
    isHidden: false,
    closable: true,
    editable: false,
    hasContextMenu: false,
    dirty: false,
    sortable: false,
    ...overrides,
  }
}

describe('TabHandle', () => {
  describe('constructor', () => {
    it('instantiates without errors', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle() },
      })
      expect(wrapper.exists()).toBe(true)
    })
  })

  describe('partial', () => {
    it('renders title correctly', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ title: 'My Tab' }) },
      })
      expect(wrapper.text()).toContain('My Tab')
    })
  })

  describe('makeActive', () => {
    it('applies active styling when isActive is true', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ isActive: true }) },
      })
      const el = wrapper.find('[class*="bg-panel-bg"]')
      expect(el.exists()).toBe(true)
    })
  })

  describe('makeInactive', () => {
    it('applies inactive styling when isActive is false', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ isActive: false }) },
      })
      const el = wrapper.find('[class*="bg-header-bg"]')
      expect(el.exists()).toBe(true)
    })
  })

  describe('setTitle', () => {
    it('updates title text and title attribute', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ title: 'Updated Title' }) },
      })
      expect(wrapper.text()).toContain('Updated Title')
      expect(wrapper.attributes('title')).toBe('Updated Title')
    })

    it('uses tooltipPath for title attribute when provided', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ title: 'Tab', tooltipPath: '/path/to/file.ts' }) },
      })
      expect(wrapper.attributes('title')).toBe('/path/to/file.ts')
    })
  })

  describe('isHidden', () => {
    it('has hidden class when isHidden is true', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ isHidden: true }) },
      })
      expect(wrapper.classes()).toContain('hidden')
    })

    it('does not have hidden class when isHidden is false', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ isHidden: false }) },
      })
      expect(wrapper.classes()).not.toContain('hidden')
    })
  })

  describe('getWidth', () => {
    it('exposes getWidth method', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle() },
      })
      expect(typeof wrapper.vm.getWidth).toBe('function')
      // In jsdom, offsetWidth is 0
      expect(wrapper.vm.getWidth()).toBe(0)
    })
  })

  describe('close handler', () => {
    it('shows close button when closable', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ closable: true }) },
      })
      // Close button has the close emit
      expect(wrapper.findComponent({ name: 'CloseButton' }).exists()).toBe(true)
    })

    it('hides close button when not closable', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ closable: false }) },
      })
      expect(wrapper.findComponent({ name: 'CloseButton' }).exists()).toBe(false)
    })

    it('hides close button when hideCloseIcon prop is true', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ closable: true }), hideCloseIcon: true },
      })
      expect(wrapper.findComponent({ name: 'CloseButton' }).exists()).toBe(false)
    })
  })

  describe('click', () => {
    it('emits click event with paneId', async () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ paneId: 'pane-42' }) },
      })
      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toEqual([['pane-42']])
    })
  })

  describe('drag-and-drop', () => {
    it('sets draggable when sortable', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ sortable: true }) },
      })
      expect(wrapper.attributes('draggable')).toBe('true')
    })

    it('not draggable when not sortable', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ sortable: false }) },
      })
      expect(wrapper.attributes('draggable')).toBe('false')
    })
  })

  describe('dirty indicator', () => {
    it('shows dirty indicator when dirty', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ dirty: true }) },
      })
      expect(wrapper.find('.rounded-full').exists()).toBe(true)
    })

    it('hides dirty indicator when not dirty', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ dirty: false }) },
      })
      expect(wrapper.find('.rounded-full').exists()).toBe(false)
    })
  })

  describe('file type icon', () => {
    it('shows icon when icon prop is set', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle({ icon: 'terminal' }) },
      })
      expect(wrapper.findComponent({ name: 'FileTypeIcon' }).exists()).toBe(true)
    })

    it('hides icon when no icon prop', () => {
      const wrapper = mount(TabHandle, {
        props: { handle: createHandle() },
      })
      expect(wrapper.findComponent({ name: 'FileTypeIcon' }).exists()).toBe(false)
    })
  })
})
