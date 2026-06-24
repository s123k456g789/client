export type StoredUser = {
  role: 'contractor' | 'customer'
  userId: number
  userName: string
}

const STORAGE_KEY = 'miniBeton-user'

export function saveUser(user: StoredUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export function loadUser(): StoredUser | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as StoredUser
  } catch {
    return null
  }
}

export function clearUser() {
  localStorage.removeItem(STORAGE_KEY)
}
