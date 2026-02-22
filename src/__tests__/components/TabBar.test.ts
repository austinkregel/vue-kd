import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TabBar from '../../components/TabBar.vue'
import type { TabHandleState } from '../../types/tab'

function createHandle(paneId: string, title: string, overrides?: Partial<TabHandleState>): TabHandleState {
  return {
    paneId,
    title,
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

describe('TabBar', () => {
  it('renders handles', () => {
    const wrapper = mount(TabBar, {
      props: {
        handles: [
          createHandle('p1', 'Tab 1'),
          createHandle('p2', 'Tab 2'),
        ],
      },
    })
    expect(wrapper.text()).toContain('Tab 1')
    expect(wrapper.text()).toContain('Tab 2')
  })

  it('hides when hidden prop is true', () => {
    const wrapper = mount(TabBar, {
      props: {
        handles: [createHandle('p1', 'Tab 1')],
        hidden: true,
      },
    })
    expect(wrapper.find('.bg-header-bg').exists()).toBe(false)
  })

  it('shows plus button when enabled', () => {
    const wrapper = mount(TabBar, {
      props: {
        handles: [],
        showPlusButton: true,
      },
    })
    expect(wrapper.findComponent({ name: 'PlusButton' }).exists()).toBe(true)
  })

  it('hides plus button when disabled', () => {
    const wrapper = mount(TabBar, {
      props: {
        handles: [],
        showPlusButton: false,
      },
    })
    expect(wrapper.findComponent({ name: 'PlusButton' }).exists()).toBe(false)
  })

  it('emits handleClick on tab click', async () => {
    const wrapper = mount(TabBar, {
      props: {
        handles: [createHandle('p1', 'Tab 1')],
      },
    })
    const handle = wrapper.findComponent({ name: 'TabHandle' })
    await handle.trigger('click')
    expect(wrapper.emitted('handleClick')).toBeTruthy()
  })
})
