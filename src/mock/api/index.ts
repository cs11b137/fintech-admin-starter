import type { MockMethod } from 'vite-plugin-mock'

import { getDict } from '../dict'
import { buildMenuResponse } from '../menu'
import { createUser, listUsers, updateUser } from '../system-users'
import { loginByPassword, profileByToken } from '../users'

function ok<T>(data: T) {
  return { code: 0, message: 'ok', data }
}

function unauthorized() {
  return [401, { code: 401, message: 'Unauthorized', data: null }] as any
}

function getTokenFromHeader(headers?: Record<string, string | string[] | undefined>) {
  const raw = headers?.authorization || headers?.Authorization
  const s = Array.isArray(raw) ? raw[0] : raw
  if (!s) return ''
  return String(s).replace(/^Bearer\s+/i, '')
}

export default [
  {
    url: '/api/login',
    method: 'post',
    response: ({ body }) => {
      const result = loginByPassword(body?.username, body?.password)
      if (!result) return [401, { code: 401, message: '用户名或密码错误', data: null }]
      return ok(result)
    }
  },
  {
    url: '/api/profile',
    method: 'get',
    response: ({ headers }) => {
      const t = getTokenFromHeader(headers)
      const profile = profileByToken(t)
      if (!profile) return unauthorized()
      return ok(profile)
    }
  },
  {
    url: '/api/menu',
    method: 'get',
    response: ({ headers }) => {
      const t = getTokenFromHeader(headers)
      const profile = profileByToken(t)
      if (!profile) return unauthorized()
      return ok(buildMenuResponse(profile))
    }
  },
  {
    url: /\/api\/dict\/(.+)/,
    method: 'get',
    response: ({ url }) => {
      const key = decodeURIComponent(url.split('/').pop() || '')
      return ok(getDict(key))
    }
  },
  {
    url: '/api/system/users',
    method: 'get',
    response: ({ query, headers }) => {
      const t = getTokenFromHeader(headers)
      const profile = profileByToken(t)
      if (!profile) return unauthorized()
      return ok(
        listUsers({
          page: Number(query?.page || 1),
          pageSize: Number(query?.pageSize || 10),
          username: String(query?.username || ''),
          status: query?.status === undefined ? undefined : Number(query.status)
        })
      )
    }
  },
  {
    url: '/api/system/users',
    method: 'post',
    response: ({ body, headers }) => {
      const t = getTokenFromHeader(headers)
      const profile = profileByToken(t)
      if (!profile) return unauthorized()
      return ok(createUser(body))
    }
  },
  {
    url: /\/api\/system\/users\/\d+/,
    method: 'put',
    response: ({ body, url, headers }) => {
      const t = getTokenFromHeader(headers)
      const profile = profileByToken(t)
      if (!profile) return unauthorized()
      const id = Number(url.split('/').pop())
      return ok(updateUser(id, body))
    }
  }
] satisfies MockMethod[]

