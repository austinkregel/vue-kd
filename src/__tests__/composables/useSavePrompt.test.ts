import { describe, it, expect } from 'vitest'
import { useSavePrompt } from '../../composables/useSavePrompt'

describe('useSavePrompt', () => {
  it('starts with no state', () => {
    const sp = useSavePrompt()
    expect(sp.state.value).toBeNull()
  })

  describe('prompt', () => {
    it('opens prompt with state', () => {
      const sp = useSavePrompt()
      sp.prompt('pane-1', 'file.ts', ['user1'])

      expect(sp.state.value).toEqual({
        isOpen: true,
        paneId: 'pane-1',
        title: 'file.ts',
        watchers: ['user1'],
      })
    })
  })

  describe('respond', () => {
    it('resolves with save', async () => {
      const sp = useSavePrompt()
      const promise = sp.prompt('pane-1', 'file.ts')

      sp.save()
      const result = await promise
      expect(result).toBe('save')
      expect(sp.state.value).toBeNull()
    })

    it('resolves with discard', async () => {
      const sp = useSavePrompt()
      const promise = sp.prompt('pane-1', 'file.ts')

      sp.discard()
      const result = await promise
      expect(result).toBe('discard')
    })

    it('resolves with cancel', async () => {
      const sp = useSavePrompt()
      const promise = sp.prompt('pane-1', 'file.ts')

      sp.cancel()
      const result = await promise
      expect(result).toBe('cancel')
    })
  })
})
