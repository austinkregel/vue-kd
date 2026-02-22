import { ref, computed } from 'vue'
import { useTabView, type UseTabViewOptions } from './useTabView'
import type { TabPaneOptions } from '../types/tab'

export interface FormTabData {
  title: string
  fields: FormFieldDef[]
  meta?: Record<string, unknown>
}

export interface FormFieldDef {
  name: string
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number'
  label?: string
  defaultValue?: unknown
  options?: { label: string; value: string }[]
  required?: boolean
}

export interface UseTabViewWithFormsOptions extends UseTabViewOptions {
  forms?: FormTabData[]
  navigable?: boolean
  goToNextFormOnSubmit?: boolean
}

export function useTabViewWithForms(options: UseTabViewWithFormsOptions = {}) {
  const {
    forms: initialForms,
    navigable = true,
    goToNextFormOnSubmit = true,
    ...tabViewOptions
  } = options

  const tabView = useTabView({
    ...tabViewOptions,
    hideHandleContainer: !navigable,
  })

  const formData = ref<Map<string, Record<string, unknown>>>(new Map())

  function createTab(form: FormTabData, index?: number): string {
    const paneOpts: TabPaneOptions = {
      title: form.title,
      closable: false,
      meta: { ...form.meta, formFields: form.fields },
    }

    const pane = tabView.addPane(paneOpts, index === undefined || index === 0)

    // Initialize form data with defaults
    const defaults: Record<string, unknown> = {}
    for (const field of form.fields) {
      defaults[field.name] = field.defaultValue ?? null
    }
    formData.value.set(pane.id, defaults)

    return pane.id
  }

  function createTabs(formList: FormTabData[]) {
    formList.forEach((form, i) => {
      createTab(form, i)
    })
  }

  function setFieldValue(paneId: string, fieldName: string, value: unknown) {
    const data = formData.value.get(paneId)
    if (data) {
      data[fieldName] = value
    }
  }

  function getFormData(paneId: string): Record<string, unknown> | null {
    return formData.value.get(paneId) ?? null
  }

  function getFinalData(): Record<string, unknown> {
    const result: Record<string, unknown> = {}
    for (const [paneId, data] of formData.value) {
      const pane = tabView.getPaneById(paneId)
      if (pane) {
        Object.assign(result, data)
      }
    }
    return result
  }

  function goToNextForm() {
    if (!navigable) return
    const currentIndex = tabView.getActivePaneIndex()
    if (currentIndex < tabView.panes.value.length - 1) {
      tabView.showPaneByIndex(currentIndex + 1)
    }
  }

  function goToPreviousForm() {
    if (!navigable) return
    const currentIndex = tabView.getActivePaneIndex()
    if (currentIndex > 0) {
      tabView.showPaneByIndex(currentIndex - 1)
    }
  }

  function submitCurrentForm() {
    if (goToNextFormOnSubmit) {
      goToNextForm()
    }
  }

  const isLastForm = computed(() => {
    return tabView.getActivePaneIndex() === tabView.panes.value.length - 1
  })

  const isFirstForm = computed(() => {
    return tabView.getActivePaneIndex() === 0
  })

  // Initialize with forms if provided
  if (initialForms) {
    createTabs(initialForms)
  }

  return {
    ...tabView,
    formData,
    createTab,
    createTabs,
    setFieldValue,
    getFormData,
    getFinalData,
    goToNextForm,
    goToPreviousForm,
    submitCurrentForm,
    isLastForm,
    isFirstForm,
    navigable,
  }
}

export type UseTabViewWithFormsReturn = ReturnType<typeof useTabViewWithForms>
