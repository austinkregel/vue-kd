import type { Meta, StoryObj } from '@storybook/vue3'
import TabView from '../components/TabView.vue'
import { useTabView } from '../composables/useTabView'

const meta: Meta<typeof TabView> = {
  title: 'Features/TabHandleMoveNav',
  component: TabView,
  decorators: [
    () => ({
      template: '<div style="height: 300px; width: 400px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof TabView>

export const OverflowNavigation: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tabs = Array.from({ length: 20 }, (_, i) => ({
        title: `module-${i + 1}.ts`,
        icon: 'file' as const,
      }))
      const tv = useTabView({ paneData: tabs })
      return { tv }
    },
    template: `
      <TabView :tab-view="tv" :show-move-nav="true">
        <template #pane="{ pane }">
          <div style="padding: 16px; color: #9c9c9c;">
            {{ pane.title }}
          </div>
        </template>
      </TabView>
    `,
  }),
}
