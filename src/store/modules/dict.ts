import { defineStore } from 'pinia'

import { apiDict } from '@/api/modules/dict'
import type { DictItem, DictMap } from '@/types/dict'

export const useDictStore = defineStore('dict', {
  state: () => ({
    dicts: {} as DictMap,
    loading: new Set<string>()
  }),
  actions: {
    getDict(key: string): DictItem[] {
      return this.dicts[key] ?? []
    },
    async ensureDict(key: string) {
      if (this.dicts[key]) return
      if (this.loading.has(key)) return
      this.loading.add(key)
      try {
        const res = await apiDict(key)
        this.dicts[key] = res.data.data
      } finally {
        this.loading.delete(key)
      }
    }
  }
})

