import { http } from '@/api/http'
import type { ApiResponse } from '@/types/api'
import type { DictItem } from '@/types/dict'

export function apiDict(key: string) {
  return http.get<ApiResponse<DictItem[]>>(`/dict/${encodeURIComponent(key)}`)
}

