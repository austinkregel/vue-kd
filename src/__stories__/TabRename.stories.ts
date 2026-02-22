import type { Meta, StoryObj } from '@storybook/vue3'
import TabView from '../components/TabView.vue'
import { useTabView } from '../composables/useTabView'

const meta: Meta<typeof TabView> = {
  title: 'Features/TabRename',
  component: TabView,
  decorators: [
    () => ({
      template: '<div style="height: 300px; width: 500px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof TabView>

export const DoubleClickToRename: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tv = useTabView({
        paneData: [
          { title: 'editable-file.ts', editable: true },
          { title: 'readonly-file.ts', editable: false },
        ],
      })
      return { tv }
    },
    template: `
      <div>
        <p style="color: #9c9c9c; margin-bottom: 8px; font-size: 12px;">
          Double-click "editable-file.ts" to rename it
        </p>
        <TabView :tab-view="tv">
          <template #pane="{ pane }">
            <div style="padding: 16px; color: #9c9c9c;">
              {{ pane.title }}
            </div>
          </template>
        </TabView>
      </div>
    `,
  }),
}
