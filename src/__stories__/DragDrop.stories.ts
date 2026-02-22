import type { Meta, StoryObj } from '@storybook/vue3'
import TabView from '../components/TabView.vue'
import { useTabView } from '../composables/useTabView'

const meta: Meta<typeof TabView> = {
  title: 'Features/DragDrop',
  component: TabView,
  decorators: [
    () => ({
      template: '<div style="height: 300px; width: 500px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof TabView>

export const DraggableTabs: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tv = useTabView({
        sortable: true,
        paneData: [
          { title: 'Drag Me 1', icon: 'file' },
          { title: 'Drag Me 2', icon: 'file' },
          { title: 'Drag Me 3', icon: 'file' },
          { title: 'Drag Me 4', icon: 'terminal' },
        ],
      })
      return { tv }
    },
    template: `
      <div>
        <p style="color: #9c9c9c; margin-bottom: 8px; font-size: 12px;">
          Drag tabs to reorder them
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
