import { describe, it, expect } from 'vitest'
import { useTabRename } from '../../composables/useTabRename'

describe('useTabRename', () => {
  it('starts in non-editing state', () => {
    const rename = useTabRename()
    expect(rename.isEditing.value).toBe(false)
    expect(rename.editingPaneId.value).toBeNull()
  })

  describe('startEditing', () => {
    it('starts editing successfully', () => {
      const rename = useTabRename()
      const result = rename.startEditing('pane-1', 'file.ts')

      expect(result).toBe(true)
      expect(rename.isEditing.value).toBe(true)
      expect(rename.editingPaneId.value).toBe('pane-1')
      expect(rename.editValue.value).toBe('file.ts')
    })

    it('returns false when tab width is less than 100px', () => {
      const rename = useTabRename()
      const result = rename.startEditing('pane-1', 'file.ts', 80)

      expect(result).toBe(false)
      expect(rename.isEditing.value).toBe(false)
    })

    it('succeeds when tab width is 100px or more', () => {
      const rename = useTabRename()
      const result = rename.startEditing('pane-1', 'file.ts', 100)

      expect(result).toBe(true)
    })
  })

  describe('getSelectionRange', () => {
    it('selects filename without extension', () => {
      const rename = useTabRename()
      const range = rename.getSelectionRange('file.ts')

      expect(range.start).toBe(0)
      expect(range.end).toBe(4) // 'file' without '.ts'
    })

    it('selects full name when no extension', () => {
      const rename = useTabRename()
      const range = rename.getSelectionRange('Makefile')

      expect(range.start).toBe(0)
      expect(range.end).toBe(8)
    })

    it('handles dotfiles', () => {
      const rename = useTabRename()
      const range = rename.getSelectionRange('.gitignore')

      expect(range.start).toBe(0)
      expect(range.end).toBe(10) // full name since dot is at position 0
    })
  })

  describe('confirmEditing', () => {
    it('returns paneId and newTitle', () => {
      const rename = useTabRename()
      rename.startEditing('pane-1', 'old.ts')
      rename.editValue.value = 'new.ts'

      const result = rename.confirmEditing()
      expect(result).toEqual({ paneId: 'pane-1', newTitle: 'new.ts' })
      expect(rename.isEditing.value).toBe(false)
    })

    it('returns null when title unchanged', () => {
      const rename = useTabRename()
      rename.startEditing('pane-1', 'file.ts')

      const result = rename.confirmEditing()
      expect(result).toBeNull()
    })

    it('returns null when title is empty', () => {
      const rename = useTabRename()
      rename.startEditing('pane-1', 'file.ts')
      rename.editValue.value = '   '

      const result = rename.confirmEditing()
      expect(result).toBeNull()
    })

    it('trims whitespace from new title', () => {
      const rename = useTabRename()
      rename.startEditing('pane-1', 'old.ts')
      rename.editValue.value = '  new.ts  '

      const result = rename.confirmEditing()
      expect(result?.newTitle).toBe('new.ts')
    })
  })

  describe('cancelEditing', () => {
    it('resets editing state', () => {
      const rename = useTabRename()
      rename.startEditing('pane-1', 'file.ts')
      rename.cancelEditing()

      expect(rename.isEditing.value).toBe(false)
      expect(rename.editingPaneId.value).toBeNull()
      expect(rename.editValue.value).toBe('')
    })
  })
})
