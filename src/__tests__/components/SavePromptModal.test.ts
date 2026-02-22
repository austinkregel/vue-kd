import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SavePromptModal from '../../components/SavePromptModal.vue'

describe('SavePromptModal', () => {
  it('renders with title', () => {
    const wrapper = mount(SavePromptModal, {
      props: { title: 'unsaved.ts' },
      global: {
        stubs: { teleport: true },
      },
    })
    expect(wrapper.text()).toContain('unsaved.ts')
  })

  it('shows watchers when provided', () => {
    const wrapper = mount(SavePromptModal, {
      props: {
        title: 'file.ts',
        watchers: ['alice', 'bob'],
      },
      global: {
        stubs: { teleport: true },
      },
    })
    expect(wrapper.text()).toContain('alice')
    expect(wrapper.text()).toContain('bob')
  })

  it('emits save on save button click', async () => {
    const wrapper = mount(SavePromptModal, {
      props: { title: 'file.ts' },
      global: {
        stubs: { teleport: true },
      },
    })
    const saveBtn = wrapper.findAll('button').find((b) => b.text().includes('Save and Close'))
    await saveBtn!.trigger('click')
    expect(wrapper.emitted('save')).toBeTruthy()
  })

  it('emits discard on discard button click', async () => {
    const wrapper = mount(SavePromptModal, {
      props: { title: 'file.ts' },
      global: {
        stubs: { teleport: true },
      },
    })
    const discardBtn = wrapper.findAll('button').find((b) => b.text().includes("Don't Save"))
    await discardBtn!.trigger('click')
    expect(wrapper.emitted('discard')).toBeTruthy()
  })

  it('emits cancel on cancel button click', async () => {
    const wrapper = mount(SavePromptModal, {
      props: { title: 'file.ts' },
      global: {
        stubs: { teleport: true },
      },
    })
    const cancelBtn = wrapper.findAll('button').find((b) => b.text() === 'Cancel')
    await cancelBtn!.trigger('click')
    expect(wrapper.emitted('cancel')).toBeTruthy()
  })
})
