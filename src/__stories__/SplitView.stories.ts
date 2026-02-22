import type { Meta, StoryObj } from '@storybook/vue3'
import SplitView from '../components/SplitView.vue'
import type { SplitPanelState } from '../types/split'

const meta: Meta<typeof SplitView> = {
  title: 'Components/SplitView',
  component: SplitView,
  decorators: [
    () => ({
      template: '<div style="height: 400px; width: 700px; background: #2B2B30;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof SplitView>

export const SinglePanel: Story = {
  render: () => ({
    components: { SplitView },
    setup() {
      const panel: SplitPanelState = {
        id: 'root',
        ratio: 1,
        tabViewId: 'tv-1',
      }
      return { panel }
    },
    template: `
      <SplitView :panel="panel">
        <template #default="{ tabViewId }">
          <div style="padding: 16px; color: #9c9c9c; height: 100%; display: flex; align-items: center; justify-content: center;">
            Panel {{ tabViewId }}
          </div>
        </template>
      </SplitView>
    `,
  }),
}

export const HorizontalSplit: Story = {
  render: () => ({
    components: { SplitView },
    setup() {
      const panel: SplitPanelState = {
        id: 'root',
        ratio: 1,
        direction: 'horizontal',
        children: [
          { id: 'left', ratio: 0.5, tabViewId: 'tv-1' },
          { id: 'right', ratio: 0.5, tabViewId: 'tv-2' },
        ],
      }
      return { panel }
    },
    template: `
      <SplitView :panel="panel">
        <template #default="{ tabViewId }">
          <div style="padding: 16px; color: #9c9c9c; height: 100%; display: flex; align-items: center; justify-content: center; border: 1px solid #4e4e4e;">
            Panel {{ tabViewId }}
          </div>
        </template>
      </SplitView>
    `,
  }),
}

export const VerticalSplit: Story = {
  render: () => ({
    components: { SplitView },
    setup() {
      const panel: SplitPanelState = {
        id: 'root',
        ratio: 1,
        direction: 'vertical',
        children: [
          { id: 'top', ratio: 0.6, tabViewId: 'tv-1' },
          { id: 'bottom', ratio: 0.4, tabViewId: 'tv-2' },
        ],
      }
      return { panel }
    },
    template: `
      <SplitView :panel="panel">
        <template #default="{ tabViewId }">
          <div style="padding: 16px; color: #9c9c9c; height: 100%; display: flex; align-items: center; justify-content: center; border: 1px solid #4e4e4e;">
            Panel {{ tabViewId }}
          </div>
        </template>
      </SplitView>
    `,
  }),
}
