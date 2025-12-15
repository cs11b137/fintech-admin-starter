import type { PageResult } from '@/types/api'
import type { SystemUser } from '@/types/system-user'

let autoId = 1000

let USERS: SystemUser[] = [
  { id: 1, username: 'admin', nickname: '管理员', status: 1, createdAt: '2025-01-01 10:00:00' },
  { id: 2, username: 'auditor', nickname: '审计员', status: 1, createdAt: '2025-01-02 10:00:00' },
  { id: 3, username: 'alice', nickname: 'Alice', status: 1, createdAt: '2025-01-03 10:00:00' },
  { id: 4, username: 'bob', nickname: 'Bob', status: 0, createdAt: '2025-01-04 10:00:00' }
]

function formatNow() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}:${pad(d.getSeconds())}`
}

export function listUsers(params: {
  page: number
  pageSize: number
  username?: string
  status?: number
}): PageResult<SystemUser> {
  const { page, pageSize, username, status } = params
  let data = USERS.slice()
  if (username) {
    const q = username.toLowerCase()
    data = data.filter((u) => u.username.toLowerCase().includes(q) || u.nickname.toLowerCase().includes(q))
  }
  if (status === 0 || status === 1) {
    data = data.filter((u) => u.status === status)
  }
  const total = data.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = data.slice(start, end)
  return { list, total, page, pageSize }
}

export function createUser(payload: Partial<SystemUser>): SystemUser {
  autoId += 1
  const created: SystemUser = {
    id: autoId,
    username: String(payload.username || ''),
    nickname: String(payload.nickname || ''),
    status: (payload.status === 0 ? 0 : 1) as 0 | 1,
    createdAt: formatNow()
  }
  USERS = [created, ...USERS]
  return created
}

export function updateUser(id: number, payload: Partial<SystemUser>): SystemUser {
  const idx = USERS.findIndex((u) => u.id === id)
  if (idx < 0) throw new Error('Not found')
  USERS[idx] = {
    ...USERS[idx],
    ...payload,
    status: payload.status === 0 ? 0 : payload.status === 1 ? 1 : USERS[idx].status
  }
  return USERS[idx]
}

