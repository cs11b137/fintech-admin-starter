const TOKEN_KEY = 'fintech_token'

export const token = {
  get() {
    return localStorage.getItem(TOKEN_KEY) || ''
  },
  set(value: string) {
    localStorage.setItem(TOKEN_KEY, value)
  },
  remove() {
    localStorage.removeItem(TOKEN_KEY)
  }
}

