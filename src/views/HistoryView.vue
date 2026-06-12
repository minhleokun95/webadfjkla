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
              @click="router.push({ name: 'Profile' })"
            >
              <i class="fa-solid fa-user-gear"></i> Thông tin tài khoản
            </div>
            <div class="sidebar-menu-item active">
              <i class="fa-solid fa-clock-rotate-left"></i> Lịch sử làm bài
            </div>
            <div class="sidebar-menu-item logout" @click="onLogout">
              <i class="fa-solid fa-right-from-bracket"></i> Đăng xuất
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="profile-content">
          <div class="content-header">
            <div class="content-title">Kết Quả Các Bài Thi Đã Làm</div>
          </div>

          <div style="overflow-x:auto;">
            <table class="history-table">
              <thead>
                <tr>
                  <th>Tên Bài Thi</th>
                  <th>Thời Gian Nộp</th>
                  <th>Kết Quả</th>
                  <th>Ghi Chú</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="userHistory.length === 0">
                  <td colspan="4" class="empty-state">
                    Bạn chưa làm bài thi nào.
                    <router-link :to="{ name: 'Home' }" style="color:#e07b1a;font-weight:600;text-decoration:underline;">
                      Làm bài ngay
                    </router-link>
                  </td>
                </tr>
                <tr v-for="(item, i) in userHistory" :key="i">
                  <td style="font-weight:600;color:#0f2365;">{{ item.quizName }}</td>
                  <td>{{ item.date }}</td>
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

    <AppFooter />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useAuth } from '@/composables/useAuth'
import { useQuizHistory } from '@/composables/useQuizHistory'

const router = useRouter()
const { currentUser, requireAuth, logout } = useAuth()
const { getForUser } = useQuizHistory()

if (!requireAuth()) {
  // redirected
}

const displayName = computed(() => currentUser.value?.username || currentUser.value?.email || 'Thành viên')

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
