import type { Meta, StoryObj } from '@storybook/vue3'
import TabHandle from '../components/TabHandle.vue'
import type { TabHandleState } from '../types/tab'

function createHandle(overrides?: Partial<TabHandleState>): TabHandleState {
  return {
    paneId: 'pane-1',
    title: 'index.ts',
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

const meta: Meta<typeof TabHandle> = {
  title: 'Components/TabHandle',
  component: TabHandle,
  argTypes: {
    handle: { control: 'object' },
  },
}

export default meta
type Story = StoryObj<typeof TabHandle>

export const Default: Story = {
  args: {
    handle: createHandle(),
  },
}

export const Active: Story = {
  args: {
    handle: createHandle({ isActive: true }),
  },
}

export const Dirty: Story = {
  args: {
    handle: createHandle({ dirty: true, title: 'unsaved.ts' }),
  },
}

export const WithIcon: Story = {
  args: {
    handle: createHandle({ icon: 'terminal', title: 'Terminal' }),
  },
}

export const Hidden: Story = {
  args: {
    handle: createHandle({ isHidden: true }),
  },
}

export const NotClosable: Story = {
  args: {
    handle: createHandle({ closable: false, title: 'Pinned Tab' }),
  },
}

export const WithWatchers: Story = {
  args: {
    handle: createHandle({ watchers: ['alice', 'bob'], title: 'collab.ts' }),
  },
}
