<script setup lang="ts">
import { useStateStore } from '@/stores/state'
import type { Tag, Item } from '@/stores/state'

const { s } = useStateStore()

const parseTags = (item: Item, val: string | number | null) => {
  if (!val) {
    item.rawTags = ''
    item.tags = []
    return
  }
  const tags = val.toString().split(';')
  const tagArray: Tag[] = []
  tags.map((tag) => {
    if (tag) {
      tagArray.push({ text: tag })
    }
  })
  item.rawTags = val.toString()
  item.tags = tagArray
}

const add = () => s.items.push({
  id: crypto.randomUUID(),
  rawTags: '',
  tags: [],
  type: 'Local',
  login: '',
  password: null,
  showPassword: false,
})

const remove = (id: string) => {
  s.items = s.items.filter(item => item.id !== id)
}
</script>

<template>
  <div class="q-pa-md">
    <div class="q-mx-md q-pa-md text-white row items-center">
      <span class="q-mr-md text-h5">Accounts</span>
      <q-btn
        outline
        color="blue-grey-3"
        icon="sym_o_add"
        class="q-pa-sm"
        @click="add"
      />
    </div>
    <q-banner dense class="text-white bg-black q-mb-md q-mx-lg">
      <q-icon name="sym_o_help" color="blue-grey-3" size="md" />
      Use the ";" separator to specify several tags
    </q-banner>
    <q-form v-for="item in s.items" :key="item.id">
      <div class="row flex-center no-wrap q-gutter-sm q-py-xs q-mx-md">
        <q-input
          :model-value="item.rawTags"
          outlined
          label="Tags"
          class="col-3"
          :rules="[s.rules.max50]"
          lazy-rules
          @update:model-value="val => parseTags(item, val)"
        />
        <q-select
          v-model="item.type"
          outlined
          :options="['Local', 'LDAP']"
          label="Type"
          class="col-2"
          :rules="[s.rules.nonempty]"
          @update:model-value="item.password = null"
        />
        <div class="col-6 row flex-center no-wrap">
          <q-input
            v-model="item.login"
            outlined
            label="Login"
            :class="item.type === 'LDAP' ? 'col-12': 'col-6'"
            :rules="[s.rules.nonempty, s.rules.max100]"
            lazy-rules
          />
          <q-input
            v-show="item.type !== 'LDAP'"
            v-model="item.password"
            outlined
            :type="item.showPassword ? 'text': 'password'"
            label="Password"
            autocomplete="off"
            class="col-6 q-pl-sm"
            :rules="[s.rules.nonempty, s.rules.max100]"
            lazy-rules
          >
            <template #append>
              <q-icon
                :name="item.showPassword ? 'sym_o_visibility' : 'sym_o_visibility_off'"
                class="cursor-pointer"
                @click="item.showPassword = !item.showPassword"
              />
            </template>
          </q-input>
        </div>
        <q-btn
          flat
          icon="sym_o_delete"
          color="blue-grey-3"
          class="q-mb-md q-pa-sm"
          @click="remove(item.id)"
        />
      </div>
    </q-form>
  </div>
</template>

<style scoped lang="sass">
</style>
