<template>
  <div class="page-wrapper page-bg">
    <AppHeader />

    <div class="profile-wrapper" style="flex:1;">
      <div class="profile-container">

        <!-- Sidebar -->
        <div class="profile-sidebar">
          <div class="avatar-box"><i class="fa-solid fa-user"></i></div>
          <div class="user-display-name">{{ displayName }}</div>
          <div class="user-role">Thành viên</div>

          <div class="sidebar-menu">
            <div
              class="sidebar-menu-item"
              :class="{ active: activeTab === 'account' }"
              @click="setTab('account')"
            >
              <i class="fa-solid fa-user-gear"></i> Thông tin tài khoản
            </div>
            <div
              class="sidebar-menu-item"
              :class="{ active: activeTab === 'history' }"
              @click="setTab('history')"
            >
              <i class="fa-solid fa-clock-rotate-left"></i> Lịch sử làm bài
            </div>
            <div class="sidebar-menu-item logout" @click="onLogout">
              <i class="fa-solid fa-right-from-bracket"></i> Đăng xuất
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="profile-content">

          <!-- ACCOUNT TAB -->
          <div v-if="activeTab === 'account'">
            <div class="content-header">
              <div class="content-title">Thông tin tài khoản</div>
              <p style="margin-top:10px;font-size:13px;color:#6b7280;">
                Dữ liệu được lưu cục bộ trong trình duyệt bằng <code>localStorage</code>.
              </p>
            </div>

            <form @submit.prevent="saveProfile">
              <div class="form-row">
                <div class="form-group">
                  <label>Tên đăng nhập (Cố định)</label>
                  <input type="text" :value="currentUser?.username" disabled />
                </div>
                <div class="form-group">
                  <label>Địa chỉ Email</label>
                  <input v-model="form.email" type="email" required placeholder="Nhập email của bạn" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Mật khẩu mới (Để trống nếu không đổi)</label>
                  <input v-model="form.password" type="password" placeholder="••••••••" />
                </div>
                <div class="form-group">
                  <label>Xác nhận mật khẩu mới</label>
                  <input v-model="form.confirmPassword" type="password" placeholder="••••••••" />
                </div>
              </div>

              <div style="text-align:right;margin-top:12px;">
                <button type="submit" class="btn-save">
                  <i class="fa-solid fa-floppy-disk"></i> Lưu thay đổi
                </button>
              </div>
            </form>
          </div>

          <!-- HISTORY TAB -->
          <div v-else>
            <div class="content-header">
              <div class="content-title">Kết Quả Các Bài Thi Đã Làm</div>
            </div>

            <div style="overflow-x:auto;">
              <table class="history-table">
                <thead>
                  <tr>
                    <th>Tên Bài Thi</th>
                    <th>Thời Gian Nộp</th>
                    <th>Thời Gian Hoàn Thành</th>
                    <th>Kết Quả</th>
                    <th>Ghi Chú</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="userHistory.length === 0">
                    <td colspan="5" class="empty-state">
                      Bạn chưa làm bài thi nào.
                      <router-link :to="{ name: 'Home' }" style="color:#e07b1a;font-weight:600;text-decoration:underline;">
                        Làm bài ngay
                      </router-link>
                    </td>
                  </tr>
                  <tr v-for="(item, i) in userHistory" :key="i">
                    <td style="font-weight:600;color:#0f2365;">{{ item.quizName }}</td>
                    <td>{{ item.date }}</td>
                    <td style="color:#4b5563;">
                      <i class="fa-regular fa-clock" style="margin-right:4px;"></i>{{ item.duration || '--' }}
                    </td>
                    <td><span class="badge-score">{{ item.score }} / {{ item.total }} Câu</span></td>
                    <td style="color:#666;font-size:13.5px;">
                      Tỉ lệ đúng: {{ Math.round((item.score / item.total) * 100) }}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useAuth } from '@/composables/useAuth'
import { useQuizHistory } from '@/composables/useQuizHistory'

const route = useRoute()
const router = useRouter()
const { currentUser, requireAuth, updateProfile, logout } = useAuth()
const { getForUser } = useQuizHistory()

// Guard
if (!requireAuth()) {
  // redirected
}

const displayName = computed(() => currentUser.value?.username || currentUser.value?.email || 'Thành viên')

// Tab management
const activeTab = ref(route.query.tab === 'history' ? 'history' : 'account')

watch(() => route.query.tab, val => {
  activeTab.value = val === 'history' ? 'history' : 'account'
})

function setTab(tab) {
  activeTab.value = tab
  router.replace({ query: tab === 'history' ? { tab: 'history' } : {} })
}

// Profile form
const form = ref({
  email: currentUser.value?.email || '',
  password: '',
  confirmPassword: '',
})

watch(currentUser, (u) => {
  if (u) form.value.email = u.email || ''
}, { immediate: true })

function saveProfile() {
  if (form.value.password && form.value.password !== form.value.confirmPassword) {
    alert('Mật khẩu xác nhận không khớp!')
    return
  }
  const result = updateProfile({
    email: form.value.email,
    password: form.value.password || null,
  })
  if (!result.ok) {
    alert(result.message)
    return
  }
  alert('Cập nhật thông tin cá nhân thành công!')
  form.value.password = ''
  form.value.confirmPassword = ''
}

// History
const userHistory = computed(() => {
  if (!currentUser.value) return []
  return getForUser(currentUser.value.username).reverse()
})

function onLogout() {
  if (confirm('Bạn có chắc chắn muốn đăng xuất không?')) {
    logout()
  }
}
</script>
