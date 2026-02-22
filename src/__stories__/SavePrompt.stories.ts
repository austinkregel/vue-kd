import type { Meta, StoryObj } from '@storybook/vue3'
import SavePromptModal from '../components/SavePromptModal.vue'

const meta: Meta<typeof SavePromptModal> = {
  title: 'Components/SavePromptModal',
  component: SavePromptModal,
}

export default meta
type Story = StoryObj<typeof SavePromptModal>

export const Default: Story = {
  args: {
    title: 'unsaved-file.ts',
  },
}

export const WithWatchers: Story = {
  args: {
    title: 'collaborative-file.ts',
    watchers: ['alice', 'bob', 'charlie'],
  },
}
