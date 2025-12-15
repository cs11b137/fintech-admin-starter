export type Role = {
  id: string
  name: string
  code: string
}

export type UserProfile = {
  id: string
  username: string
  nickname: string
  roles: Role[]
}

export type LoginResult = {
  token: string
  profile: UserProfile
}

