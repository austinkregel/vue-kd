import type { Config } from 'tailwindcss'

export const kodingPreset: Config = {
  content: [],
  theme: {
    extend: {
      colors: {
        'panel-bg': '#2B2B30',
        'header-bg': '#131315',
        'tab-inactive': '#5C5C5C',
        'tab-active': '#9C9C9C',
        'tab-focused': '#FFFFFF',
        'accent': '#67A2EE',
        'input-bg': '#121212',
        'input-border': '#4e4e4e',
        'input-text': '#b2b2b2',
        'split-region': 'rgba(20,181,96,0.6)',
      },
      spacing: {
        'tab-h': '37px',
      },
      maxWidth: {
        'tab': '128px',
      },
      minWidth: {
        'tab': '30px',
      },
      transitionDuration: {
        'fast': '177ms',
        'split': '347ms',
      },
    },
  },
}
