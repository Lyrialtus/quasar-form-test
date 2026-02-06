import { reactive } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'

interface Item {
  id: string
}

const config = {
  persist: {
    storage: sessionStorage,
  },
}

export const useStateStore = defineStore('state', () => {
  const s = reactive({
    items: [] as Item[],
  })

  return { s }
}, config)

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStateStore, import.meta.hot))
}
