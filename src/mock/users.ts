import type { UserProfile } from '@/types/auth'

type UserEntity = UserProfile & {
  password: string
  permissions: string[]
}

const ROLES = {
  admin: { id: 'r_admin', name: '管理员', code: 'admin' },
  auditor: { id: 'r_auditor', name: '审计员', code: 'auditor' }
}

const ALL_PERMS = [
  'dashboard:view',
  'system:user:view',
  'system:user:add',
  'system:user:edit'
]

const USERS: UserEntity[] = [
  {
    id: 'u_admin',
    username: 'admin',
    nickname: '管理员',
    roles: [ROLES.admin],
    password: '123456',
    permissions: ALL_PERMS
  },
  {
    id: 'u_auditor',
    username: 'auditor',
    nickname: '审计员',
    roles: [ROLES.auditor],
    password: '123456',
    permissions: ['dashboard:view', 'system:user:view']
  }
]

const TOKEN_MAP = new Map<string, string>([
  ['token-admin', 'admin'],
  ['token-auditor', 'auditor']
])

export function loginByPassword(username?: string, password?: string) {
  const user = USERS.find((u) => u.username === username && u.password === password)
  if (!user) return null
  const token = user.username === 'admin' ? 'token-admin' : 'token-auditor'
  TOKEN_MAP.set(token, user.username)
  const profile: UserProfile = {
    id: user.id,
    username: user.username,
    nickname: user.nickname,
    roles: user.roles
  }
  return { token, profile }
}

export function profileByToken(token: string): UserProfile | null {
  const username = TOKEN_MAP.get(token)
  const user = USERS.find((u) => u.username === username)
  if (!user) return null
  return { id: user.id, username: user.username, nickname: user.nickname, roles: user.roles }
}

export function permissionsByProfile(profile: UserProfile) {
  const user = USERS.find((u) => u.id === profile.id)
  return user?.permissions ?? []
}

