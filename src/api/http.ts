import axios, { AxiosError } from 'axios'
import { ElMessage } from 'element-plus'

import { router } from '@/router'
import { pinia } from '@/store'
import type { ApiResponse } from '@/types/api'
import { token } from '@/utils/token'

export const http = axios.create({
  baseURL: import.meta.env.VITE_BASE_API,
  timeout: 15000
})

http.interceptors.request.use((config) => {
  const t = token.get()
  if (t) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${t}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<unknown>>) => {
    const status = error.response?.status
    const message = error.response?.data?.message || error.message || 'Request Error'

    if (status === 401) {
      const { useUserStore } = await import('@/store/modules/user')
      useUserStore(pinia).logout()
      if (router.currentRoute.value.path !== '/login') {
        await router.replace({ path: '/login', query: { redirect: router.currentRoute.value.fullPath } })
      }
      return Promise.reject(new Error('Unauthorized'))
    }

    ElMessage.error(message)
    return Promise.reject(new Error(message))
  }
)
