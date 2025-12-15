import { http } from '@/api/http'
import type { ApiResponse } from '@/types/api'
import type { LoginResult, UserProfile } from '@/types/auth'
import type { MenuResponse } from '@/types/menu'

export function apiLogin(data: { username: string; password: string }) {
  return http.post<ApiResponse<LoginResult>>('/login', data)
}

export function apiProfile() {
  return http.get<ApiResponse<UserProfile>>('/profile')
}

export function apiMenu() {
  return http.get<ApiResponse<MenuResponse>>('/menu')
}

