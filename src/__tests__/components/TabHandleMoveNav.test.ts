import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TabHandleMoveNav from '../../components/TabHandleMoveNav.vue'

describe('TabHandleMoveNav', () => {
  it('exists', () => {
    expect(TabHandleMoveNav).toBeDefined()
  })

  describe('viewAppended', () => {
    it('creates left and right nav subviews when visible', () => {
      const wrapper = mount(TabHandleMoveNav, {
        props: { isVisible: true },
      })

      const buttons = wrapper.findAll('button')
      expect(buttons).toHaveLength(2)

      // First button is left nav
      expect(buttons[0].attributes('title')).toBe('Scroll left')
      // Second button is right nav
      expect(buttons[1].attributes('title')).toBe('Scroll right')
    })

    it('hides when not visible', () => {
      const wrapper = mount(TabHandleMoveNav, {
        props: { isVisible: false },
      })

      expect(wrapper.findAll('button')).toHaveLength(0)
    })
  })

  it('emits moveLeft on left button click', async () => {
    const wrapper = mount(TabHandleMoveNav, {
      props: { isVisible: true },
    })

    const buttons = wrapper.findAll('button')
    await buttons[0].trigger('click')
    expect(wrapper.emitted('moveLeft')).toBeTruthy()
  })

  it('emits moveRight on right button click', async () => {
    const wrapper = mount(TabHandleMoveNav, {
      props: { isVisible: true },
    })

    const buttons = wrapper.findAll('button')
    await buttons[1].trigger('click')
    expect(wrapper.emitted('moveRight')).toBeTruthy()
  })
})
