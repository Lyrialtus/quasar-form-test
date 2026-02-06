<script setup lang="ts">
import { useStateStore } from '@/stores/state'

const { s } = useStateStore()

const add = () => s.items.push({ id: crypto.randomUUID() })

const remove = (id: string) => {
  s.items = s.items.filter(item => item.id !== id)
}
</script>

<template>
  <div class="q-pa-md">
    <p class="text-white">
      Test
      <q-btn
        outline
        color="blue-grey-3"
        icon="sym_o_add"
        class="q-pa-sm"
        @click="add"
      />
    </p>
    <q-banner dense class="text-white bg-black">
      <q-icon name="sym_o_help" color="blue-grey-3" />
      Lorem ipsum dolor sit amet, consectetur adipiscing elit
    </q-banner>
    <div v-for="item in s.items" :key="item.id">
      <div class="row flex-center no-wrap">
        <div class="text-grey">
          {{ item.id }}
        </div>
        <q-btn
          flat
          icon="sym_o_delete"
          class="q-pa-sm"
          color="blue-grey-3"
          @click="remove(item.id)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="sass">
</style>
