import { describe, it, expect } from 'vitest'
import { useFullscreen } from '../../composables/useFullscreen'

describe('useFullscreen', () => {
  it('starts not fullscreen', () => {
    const fs = useFullscreen()
    expect(fs.isFullscreen.value).toBe(false)
  })

  it('toggles fullscreen', () => {
    const fs = useFullscreen()
    fs.toggle()
    expect(fs.isFullscreen.value).toBe(true)
    fs.toggle()
    expect(fs.isFullscreen.value).toBe(false)
  })

  it('enters fullscreen', () => {
    const fs = useFullscreen()
    fs.enter()
    expect(fs.isFullscreen.value).toBe(true)
  })

  it('exits fullscreen', () => {
    const fs = useFullscreen()
    fs.enter()
    fs.exit()
    expect(fs.isFullscreen.value).toBe(false)
  })
})
