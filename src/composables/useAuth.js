// src/composables/useAuth.js
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const currentUser = ref(null)

function loadUser() {
  try {
    const json = localStorage.getItem('currentUser')
    currentUser.value = json ? JSON.parse(json) : null
  } catch {
    currentUser.value = null
  }
}

// Load on module init
loadUser()

export function useAuth() {
  const router = useRouter()

  const isLoggedIn = computed(() => !!currentUser.value)
  const username = computed(() => currentUser.value?.username || currentUser.value?.email || '')

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem('mock_users')) || []
    } catch {
      return []
    }
  }

  function saveUsers(users) {
    localStorage.setItem('mock_users', JSON.stringify(users))
  }

  function register({ username, email, password }) {
    const users = getUsers()
    const exists = users.some(u => u.username === username || u.email === email)
    if (exists) {
      return { ok: false, message: 'Tài khoản hoặc Email này đã được đăng ký trước đó!' }
    }
    users.push({ username, email, password })
    saveUsers(users)
    return { ok: true }
  }

  function login({ account, password }) {
    const users = getUsers()
    const user = users.find(
      u => (u.username === account || u.email === account) && u.password === password
    )
    if (!user) {
      return { ok: false, message: 'Sai tài khoản hoặc mật khẩu! Vui lòng kiểm tra lại.' }
    }
    currentUser.value = user
    localStorage.setItem('currentUser', JSON.stringify(user))
    return { ok: true, user }
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('currentUser')
    router.push({ name: 'Auth', query: { tab: 'login' } })
  }

  function updateProfile({ email, password }) {
    const users = getUsers()
    if (!currentUser.value) return { ok: false, message: 'Chưa đăng nhập.' }

    if (!email) return { ok: false, message: 'Email không được để trống.' }

    if (password) {
      if (password.length < 6) return { ok: false, message: 'Mật khẩu mới phải từ 6 ký tự trở lên!' }
    }

    if (email !== currentUser.value.email) {
      const taken = users.some(u => u.email === email && u.username !== currentUser.value.username)
      if (taken) return { ok: false, message: 'Email này đã được sử dụng!' }
      currentUser.value.email = email
    }

    if (password) {
      currentUser.value.password = password
    }

    const idx = users.findIndex(u => u.username === currentUser.value.username)
    if (idx !== -1) users[idx] = { ...currentUser.value }
    else users.push({ ...currentUser.value })

    saveUsers(users)
    localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
    return { ok: true }
  }

  function requireAuth() {
    loadUser()
    if (!currentUser.value) {
      router.push({ name: 'Auth', query: { tab: 'login' } })
      return false
    }
    return true
  }

  return {
    currentUser,
    isLoggedIn,
    username,
    register,
    login,
    logout,
    updateProfile,
    requireAuth,
    loadUser,
  }
}
