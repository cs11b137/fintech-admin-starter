import type { DictItem } from '@/types/dict'

const DICTS: Record<string, DictItem[]> = {
  status: [
    { label: '启用', value: 1 },
    { label: '停用', value: 0 }
  ]
}

export function getDict(key: string): DictItem[] {
  return DICTS[key] ?? []
}

