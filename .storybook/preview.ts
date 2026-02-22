import type { Preview } from '@storybook/vue3'
import '../src/styles/main.css'

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'koding-dark',
      values: [
        { name: 'koding-dark', value: '#2B2B30' },
        { name: 'light', value: '#ffffff' },
      ],
    },
  },
}

export default preview
