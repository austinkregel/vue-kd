import { describe, it, expect } from 'vitest'
import { useTabViewWithForms, type FormTabData } from '../../composables/useTabViewWithForms'

function createForm(title: string, fields: FormTabData['fields'] = []): FormTabData {
  return { title, fields }
}

describe('useTabViewWithForms', () => {
  it('exists', () => {
    expect(useTabViewWithForms).toBeDefined()
    expect(typeof useTabViewWithForms).toBe('function')
  })

  describe('constructor', () => {
    it('instantiates with forms option', () => {
      const tv = useTabViewWithForms({
        forms: [
          createForm('Step 1', [{ name: 'username', type: 'text' }]),
          createForm('Step 2', [{ name: 'email', type: 'text' }]),
        ],
      })

      expect(tv.panes.value).toHaveLength(2)
      expect(tv.panes.value[0].title).toBe('Step 1')
      expect(tv.panes.value[1].title).toBe('Step 2')
    })

    it('instantiates without forms', () => {
      const tv = useTabViewWithForms()
      expect(tv.panes.value).toHaveLength(0)
    })

    it('hides handle container when not navigable', () => {
      const tv = useTabViewWithForms({ navigable: false })
      expect(tv.handleContainerHidden.value).toBe(true)
    })
  })

  describe('createTabs', () => {
    it('creates tabs from forms array', () => {
      const tv = useTabViewWithForms()
      tv.createTabs([
        createForm('Form A', [{ name: 'field1', type: 'text' }]),
        createForm('Form B', [{ name: 'field2', type: 'number' }]),
      ])

      expect(tv.panes.value).toHaveLength(2)
      expect(tv.panes.value[0].closable).toBe(false) // Form tabs are not closable
    })

    it('initializes form data with defaults', () => {
      const tv = useTabViewWithForms()
      tv.createTabs([
        createForm('Form', [
          { name: 'name', type: 'text', defaultValue: 'John' },
          { name: 'age', type: 'number', defaultValue: 25 },
        ]),
      ])

      const data = tv.getFormData(tv.panes.value[0].id)
      expect(data).toEqual({ name: 'John', age: 25 })
    })
  })

  describe('getFinalData', () => {
    it('collects combined form data', () => {
      const tv = useTabViewWithForms({
        forms: [
          createForm('Step 1', [
            { name: 'username', type: 'text', defaultValue: 'alice' },
          ]),
          createForm('Step 2', [
            { name: 'email', type: 'text', defaultValue: 'alice@example.com' },
          ]),
        ],
      })

      const finalData = tv.getFinalData()
      expect(finalData).toEqual({
        username: 'alice',
        email: 'alice@example.com',
      })
    })

    it('reflects updated field values', () => {
      const tv = useTabViewWithForms({
        forms: [
          createForm('Form', [
            { name: 'name', type: 'text', defaultValue: 'initial' },
          ]),
        ],
      })

      tv.setFieldValue(tv.panes.value[0].id, 'name', 'updated')
      expect(tv.getFinalData()).toEqual({ name: 'updated' })
    })
  })

  describe('auto-advance', () => {
    it('goToNextFormOnSubmit advances to next form', () => {
      const tv = useTabViewWithForms({
        goToNextFormOnSubmit: true,
        forms: [
          createForm('Step 1'),
          createForm('Step 2'),
          createForm('Step 3'),
        ],
      })

      expect(tv.getActivePaneIndex()).toBe(0)
      tv.submitCurrentForm()
      expect(tv.getActivePaneIndex()).toBe(1)
      tv.submitCurrentForm()
      expect(tv.getActivePaneIndex()).toBe(2)
    })

    it('does not advance past last form', () => {
      const tv = useTabViewWithForms({
        goToNextFormOnSubmit: true,
        forms: [
          createForm('Step 1'),
          createForm('Step 2'),
        ],
      })

      tv.showPaneByIndex(1)
      tv.submitCurrentForm()
      expect(tv.getActivePaneIndex()).toBe(1) // Still on last
    })

    it('isFirstForm and isLastForm are computed correctly', () => {
      const tv = useTabViewWithForms({
        forms: [
          createForm('Step 1'),
          createForm('Step 2'),
          createForm('Step 3'),
        ],
      })

      expect(tv.isFirstForm.value).toBe(true)
      expect(tv.isLastForm.value).toBe(false)

      tv.showPaneByIndex(2)
      expect(tv.isFirstForm.value).toBe(false)
      expect(tv.isLastForm.value).toBe(true)
    })
  })

  describe('navigation', () => {
    it('goToPreviousForm goes back', () => {
      const tv = useTabViewWithForms({
        forms: [createForm('Step 1'), createForm('Step 2')],
      })

      tv.showPaneByIndex(1)
      tv.goToPreviousForm()
      expect(tv.getActivePaneIndex()).toBe(0)
    })

    it('goToPreviousForm does nothing at first form', () => {
      const tv = useTabViewWithForms({
        forms: [createForm('Step 1'), createForm('Step 2')],
      })

      tv.goToPreviousForm()
      expect(tv.getActivePaneIndex()).toBe(0)
    })
  })
})
