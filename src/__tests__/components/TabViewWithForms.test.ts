import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TabViewWithForms from '../../components/TabViewWithForms.vue'

describe('TabViewWithForms', () => {
  it('exists', () => {
    expect(TabViewWithForms).toBeDefined()
  })

  it('renders with forms option', () => {
    const wrapper = mount(TabViewWithForms, {
      props: {
        options: {
          forms: [
            { title: 'Step 1', fields: [{ name: 'username', type: 'text' as const }] },
            { title: 'Step 2', fields: [{ name: 'email', type: 'text' as const }] },
          ],
        },
      },
    })
    expect(wrapper.exists()).toBe(true)
  })

  it('exposes getFinalData', () => {
    const wrapper = mount(TabViewWithForms, {
      props: {
        options: {
          forms: [
            {
              title: 'Form',
              fields: [{ name: 'name', type: 'text' as const, defaultValue: 'test' }],
            },
          ],
        },
      },
    })
    expect(typeof wrapper.vm.getFinalData).toBe('function')
    expect(wrapper.vm.getFinalData()).toEqual({ name: 'test' })
  })
})
