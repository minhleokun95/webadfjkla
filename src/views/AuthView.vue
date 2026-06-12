<template>
  <div class="page-wrapper">
    <AppHeader />

    <div class="auth-wrapper" style="flex:1;">
      <!-- REGISTER FORM -->
      <div v-if="activeTab === 'register'" class="auth-container">
        <div class="auth-title">Đăng Ký Tài Khoản</div>
        <form class="auth-form" @submit.prevent="handleRegister">
          <div class="form-group">
            <label>Tên đăng nhập</label>
            <input v-model="reg.username" type="text" placeholder="Nhập tên tài khoản" required />
          </div>
          <div class="form-group">
            <label>Địa chỉ Email</label>
            <input v-model="reg.email" type="email" placeholder="Nhập địa chỉ email" required />
          </div>
          <div class="form-group">
            <label>Mật khẩu</label>
            <input v-model="reg.password" type="password" placeholder="••••••••" required />
          </div>
          <button type="submit" class="btn-auth-submit">ĐĂNG KÝ</button>
          <p style="text-align:center;margin-top:18px;font-size:14px;color:#555;">
            Đã có tài khoản?
            <a @click.prevent="activeTab = 'login'">Đăng nhập ngay</a>
          </p>
        </form>
      </div>

      <!-- LOGIN FORM -->
      <div v-else class="auth-container">
        <div class="auth-title">Đăng Nhập</div>
        <form class="auth-form" @submit.prevent="handleLogin">
          <div class="form-group">
            <label>Tài khoản hoặc Email</label>
            <input v-model="log.account" type="text" placeholder="Nhập tài khoản hoặc email" required />
          </div>
          <div class="form-group">
            <label>Mật khẩu</label>
            <input v-model="log.password" type="password" placeholder="••••••••" required />
          </div>
          <div class="form-links">
            <a href="#">Quên mật khẩu?</a>
          </div>
          <button type="submit" class="btn-auth-submit">ĐĂNG NHẬP</button>
          <p style="text-align:center;margin-top:18px;font-size:14px;color:#555;">
            Chưa có tài khoản?
            <a @click.prevent="activeTab = 'register'">Đăng ký ngay</a>
          </p>
        </form>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { register, login } = useAuth()

// Determine initial tab from query param
const activeTab = ref(route.query.tab === 'login' ? 'login' : 'register')

watch(() => route.query.tab, (val) => {
  activeTab.value = val === 'login' ? 'login' : 'register'
})

watch(activeTab, (val) => {
  router.replace({ query: { tab: val } })
})

// Register form state
const reg = ref({ username: '', email: '', password: '' })

function handleRegister() {
  const result = register(reg.value)
  if (!result.ok) {
    alert(result.message)
    return
  }
  alert('Đăng ký tài khoản thành công! Bạn có thể đăng nhập ngay.')
  reg.value = { username: '', email: '', password: '' }
  activeTab.value = 'login'
}

// Login form state
const log = ref({ account: '', password: '' })

function handleLogin() {
  const result = login(log.value)
  if (!result.ok) {
    alert(result.message)
    return
  }
  alert(`Đăng nhập thành công! Chào mừng ${result.user.username}.`)
  router.push({ name: 'Home' })
}
</script>
