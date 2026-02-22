import type { Meta, StoryObj } from '@storybook/vue3'
import { h, defineComponent } from 'vue'
import TabView from '../components/TabView.vue'
import SplitView from '../components/SplitView.vue'
import { useTabView, type UseTabViewReturn } from '../composables/useTabView'
import { useSplitView } from '../composables/useSplitView'
import type { SplitPanelState } from '../types/split'

const CompleteIDEDemo = defineComponent({
  name: 'CompleteIDEDemo',
  components: { TabView, SplitView },
  setup() {
    const splitView = useSplitView()

    const tabViews = new Map<string, UseTabViewReturn>()

    function getOrCreateTabView(tabViewId: string) {
      if (!tabViews.has(tabViewId)) {
        const tv = useTabView({
          sortable: true,
          paneData: [
            { title: `file-${tabViewId.slice(0, 4)}.ts`, icon: 'file', editable: true },
          ],
        })
        tabViews.set(tabViewId, tv)
      }
      return tabViews.get(tabViewId)!
    }

    function addTab(tabViewId: string) {
      const tv = getOrCreateTabView(tabViewId)
      const num = tv.panes.value.length + 1
      tv.addPane({ title: `new-${num}.ts`, icon: 'file', editable: true, closable: true })
    }

    return { splitView, getOrCreateTabView, addTab }
  },
  template: `
    <div style="height: 100%; width: 100%; background: #2B2B30;">
      <SplitView :panel="splitView.root.value" :min-panel-size="100">
        <template #default="{ panel, tabViewId }">
          <TabView
            v-if="tabViewId"
            :tab-view="getOrCreateTabView(tabViewId)"
            :show-plus-button="true"
            :show-fullscreen-button="true"
            :show-close-button="true"
            @plus="addTab(tabViewId)"
          >
            <template #pane="{ pane }">
              <div style="padding: 16px; color: #9c9c9c; font-family: monospace; font-size: 13px;">
                <div style="color: #5c5c5c;">// {{ pane.title }}</div>
                <div style="margin-top: 8px;">
                  <span style="color: #67A2EE;">export</span>
                  <span style="color: #9c9c9c;"> function </span>
                  <span style="color: #e8bf6a;">main</span>
                  <span style="color: #9c9c9c;">() {</span>
                </div>
                <div style="padding-left: 16px; color: #6a8759;">
                  console.log("Hello from {{ pane.title }}")
                </div>
                <div style="color: #9c9c9c;">}</div>
              </div>
            </template>
          </TabView>
        </template>
      </SplitView>
    </div>
  `,
})

const meta: Meta<typeof CompleteIDEDemo> = {
  title: 'Demo/CompleteIDE',
  component: CompleteIDEDemo,
  decorators: [
    () => ({
      template: '<div style="height: 600px; width: 900px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof CompleteIDEDemo>

export const SinglePanel: Story = {}
