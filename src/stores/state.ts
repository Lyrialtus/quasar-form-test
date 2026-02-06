import { reactive } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'

export interface Tag {
  text: string
}

export interface Item {
  id: string
  rawTags: string
  tags: Tag[]
  type: string
  login: string
  password: null | string
  showPassword: boolean
}

const config = {
  persist: {
    storage: sessionStorage,
  },
}

export const useStateStore = defineStore('state', () => {
  const s = reactive({
    items: [] as Item[],
    rules: {
      nonempty: (val: null | string) => !!val || 'Required!',
      max50: (val: null | string) => (!val || val.length <= 50) || 'Max length is 50 symbols!',
      max100: (val: null | string) => (!val || val.length <= 100) || 'Max length is 100 symbols!',
    },
  })

  return { s }
}, config)

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStateStore, import.meta.hot))
}
