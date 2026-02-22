import type { Meta, StoryObj } from '@storybook/vue3'
import ContextMenu from '../components/ContextMenu.vue'

const meta: Meta<typeof ContextMenu> = {
  title: 'Components/ContextMenu',
  component: ContextMenu,
}

export default meta
type Story = StoryObj<typeof ContextMenu>

export const Default: Story = {
  args: {
    position: { x: 50, y: 50 },
    items: [
      { label: 'Close', action: () => console.log('Close') },
      { label: 'Close Others', action: () => console.log('Close Others') },
      { label: 'Close All', action: () => console.log('Close All') },
      { label: '', action: () => {}, separator: true },
      { label: 'Copy Path', action: () => console.log('Copy Path') },
      { label: 'Reveal in File Tree', action: () => console.log('Reveal') },
    ],
  },
}

export const WithDisabledItem: Story = {
  args: {
    position: { x: 50, y: 50 },
    items: [
      { label: 'Save', action: () => {}, disabled: true },
      { label: 'Save As', action: () => {} },
      { label: 'Close', action: () => {} },
    ],
  },
}
