import type { Config } from 'tailwindcss'
import { kodingPreset } from './src/styles/preset'

export default {
  content: ['./src/**/*.{vue,ts}'],
  presets: [kodingPreset],
} satisfies Config
