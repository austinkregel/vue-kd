import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TabView from '../../components/TabView.vue'
import { useTabView } from '../../composables/useTabView'

describe('TabView', () => {
  it('renders without errors', () => {
    const wrapper = mount(TabView)
    expect(wrapper.exists()).toBe(true)
  })

  it('accepts external tabView', () => {
    const tv = useTabView()
    tv.addPane({ title: 'Tab 1' })

    const wrapper = mount(TabView, {
      props: { tabView: tv },
    })
    expect(wrapper.text()).toContain('Tab 1')
  })

  it('creates internal tabView from options', () => {
    const wrapper = mount(TabView, {
      props: {
        options: { paneData: [{ title: 'Auto Tab' }] },
      },
    })
    expect(wrapper.text()).toContain('Auto Tab')
  })

  it('exposes tabView via ref', () => {
    const wrapper = mount(TabView)
    expect(wrapper.vm.tabView).toBeDefined()
    expect(typeof wrapper.vm.tabView.addPane).toBe('function')
  })

  it('renders pane content via slot', () => {
    const tv = useTabView()
    tv.addPane({ title: 'Slotted' })

    const wrapper = mount(TabView, {
      props: { tabView: tv },
      slots: {
        pane: '<div class="custom-content">Custom</div>',
      },
    })
    expect(wrapper.find('.custom-content').exists()).toBe(true)
  })
})
