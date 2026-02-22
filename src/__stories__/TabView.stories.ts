import type { Meta, StoryObj } from '@storybook/vue3'
import { h } from 'vue'
import TabView from '../components/TabView.vue'
import { useTabView } from '../composables/useTabView'

const meta: Meta<typeof TabView> = {
  title: 'Components/TabView',
  component: TabView,
  decorators: [
    () => ({
      template: '<div style="height: 400px; width: 600px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof TabView>

export const Default: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tv = useTabView({
        paneData: [
          { title: 'index.ts', icon: 'file' },
          { title: 'App.vue', icon: 'file' },
          { title: 'Terminal', icon: 'terminal' },
        ],
      })
      return { tv }
    },
    template: `
      <TabView :tab-view="tv" :show-plus-button="true">
        <template #pane="{ pane }">
          <div style="padding: 16px; color: #9c9c9c;">
            Content of {{ pane.title }}
          </div>
        </template>
      </TabView>
    `,
  }),
}

export const SingleTab: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tv = useTabView({
        paneData: [{ title: 'Single Tab' }],
      })
      return { tv }
    },
    template: `
      <TabView :tab-view="tv">
        <template #pane="{ pane }">
          <div style="padding: 16px; color: #9c9c9c;">
            {{ pane.title }} content
          </div>
        </template>
      </TabView>
    `,
  }),
}

export const ManyTabs: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tabs = Array.from({ length: 15 }, (_, i) => ({
        title: `file-${i + 1}.ts`,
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

export const WithDirtyTabs: Story = {
  render: () => ({
    components: { TabView },
    setup() {
      const tv = useTabView({
        paneData: [
          { title: 'saved.ts' },
          { title: 'unsaved.ts', dirty: true },
          { title: 'another.ts', dirty: true },
        ],
      })
      return { tv }
    },
    template: `
      <TabView :tab-view="tv">
        <template #pane="{ pane }">
          <div style="padding: 16px; color: #9c9c9c;">
            {{ pane.title }} - {{ pane.options.dirty ? 'Modified' : 'Saved' }}
          </div>
        </template>
      </TabView>
    `,
  }),
}
