import type { Meta, StoryObj } from '@storybook/vue3'
import TabViewWithForms from '../components/TabViewWithForms.vue'

const meta: Meta<typeof TabViewWithForms> = {
  title: 'Components/TabViewWithForms',
  component: TabViewWithForms,
  decorators: [
    () => ({
      template: '<div style="height: 400px; width: 500px;"><story /></div>',
    }),
  ],
}

export default meta
type Story = StoryObj<typeof TabViewWithForms>

export const MultiStepForm: Story = {
  render: () => ({
    components: { TabViewWithForms },
    setup() {
      return {
        options: {
          forms: [
            {
              title: 'Account',
              fields: [
                { name: 'username', type: 'text' as const, label: 'Username', defaultValue: '' },
                { name: 'email', type: 'text' as const, label: 'Email', defaultValue: '' },
              ],
            },
            {
              title: 'Profile',
              fields: [
                { name: 'bio', type: 'textarea' as const, label: 'Bio', defaultValue: '' },
              ],
            },
            {
              title: 'Settings',
              fields: [
                { name: 'theme', type: 'select' as const, label: 'Theme', defaultValue: 'dark', options: [
                  { label: 'Dark', value: 'dark' },
                  { label: 'Light', value: 'light' },
                ]},
              ],
            },
          ],
          navigable: true,
          goToNextFormOnSubmit: true,
        },
      }
    },
    template: `
      <TabViewWithForms :options="options">
        <template #form="{ pane, formData, setField }">
          <div style="padding: 16px; color: #9c9c9c;">
            <h3>{{ pane.title }}</h3>
            <p style="font-size: 12px;">Form data: {{ JSON.stringify(formData) }}</p>
          </div>
        </template>
      </TabViewWithForms>
    `,
  }),
}
