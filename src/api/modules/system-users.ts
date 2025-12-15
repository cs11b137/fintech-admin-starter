import { http } from '@/api/http'
import type { ApiResponse, PageResult } from '@/types/api'
import type { SystemUser } from '@/types/system-user'

export type UserListQuery = {
  page: number
  pageSize: number
  username?: string
  status?: '' | 0 | 1
}

export function apiUserList(params: UserListQuery) {
  return http.get<ApiResponse<PageResult<SystemUser>>>('/system/users', { params })
}

export function apiUserCreate(data: Omit<SystemUser, 'id' | 'createdAt'>) {
  return http.post<ApiResponse<SystemUser>>('/system/users', data)
}

export function apiUserUpdate(id: number, data: Partial<Omit<SystemUser, 'id' | 'createdAt'>>) {
  return http.put<ApiResponse<SystemUser>>(`/system/users/${id}`, data)
}

