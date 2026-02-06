import { reactive } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'

interface Item {
  id: string
}

export const useStateStore = defineStore('state', () => {
  const s = reactive({
    items: [] as Item[],
  })

  return { s }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStateStore, import.meta.hot))
}
