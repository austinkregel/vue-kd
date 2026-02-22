import type { Meta, StoryObj } from '@storybook/vue3'
import TabView from '../components/TabView.vue'
import { useTabView } from '../composables/useTabView'

const meta: Meta<typeof TabView> = {
  title: 'Features/FullScreen',
  component: TabView,
  decorators: [
    () => ({
      template: '<div style="height: 300px; width: 500px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof TabView>

export const FullscreenToggle: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tv = useTabView({
        paneData: [
          { title: 'index.ts', icon: 'file' },
          { title: 'App.vue', icon: 'file' },
        ],
      })
      return { tv }
    },
    template: `
      <div>
        <p style="color: #9c9c9c; margin-bottom: 8px; font-size: 12px;">
          Click the fullscreen button in the tab bar (hover over right side)
        </p>
        <TabView :tab-view="tv" :show-fullscreen-button="true">
          <template #pane="{ pane }">
            <div style="padding: 16px; color: #9c9c9c;">
              {{ pane.title }} content
            </div>
          </template>
        </TabView>
      </div>
    `,
  }),
}
