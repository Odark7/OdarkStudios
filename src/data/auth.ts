const AUTH_KEY = 'odark-admin-auth'
const PASS_KEY = 'odark-admin-pass'
const DEFAULT_PASS = 'odark2026'

export function getAdminPassword(): string {
  if (typeof window === 'undefined') return DEFAULT_PASS
  return localStorage.getItem(PASS_KEY) || DEFAULT_PASS
}

export function setAdminPassword(next: string) {
  localStorage.setItem(PASS_KEY, next)
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === 'undefined') return false
  return sessionStorage.getItem(AUTH_KEY) === '1'
}

export function loginAdmin(password: string): boolean {
  if (password === getAdminPassword()) {
    sessionStorage.setItem(AUTH_KEY, '1')
    return true
  }
  return false
}

export function logoutAdmin() {
  sessionStorage.removeItem(AUTH_KEY)
}
