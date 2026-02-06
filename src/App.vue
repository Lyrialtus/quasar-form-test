<script setup lang="ts">
import { useStateStore } from '@/stores/state'

const { s } = useStateStore()
console.log(s)
s.items.push({ id: 42 })
console.log(s)
</script>

<template>
  <div class="q-pa-md">
    <p class="test">
      Test
      <q-btn outline color="blue-grey-3" icon="add" class="q-pa-sm" />
    </p>
    <div v-for="item in s.items" :key="item.id">
      <div class="row flex-center no-wrap">
        <div class="text-grey">
          test {{ item.id }}
        </div>
        <q-btn
          flat
          icon="delete"
          class="q-pa-sm"
          color="blue-grey-3"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="sass">
.test
  color: aliceblue
</style>
