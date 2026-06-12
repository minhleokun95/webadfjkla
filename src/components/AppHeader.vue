<template>
  <!-- TOP BAR -->
  <div class="topbar">
    <div class="topbar-inner">
      <!-- Logo -->
      <router-link :to="{ name: 'Home' }" class="logo-text">
        <img
          src="https://dethitracnghiem.vn/wp-content/uploads/2024/08/cropped-logo-itracnghiem.png"
          alt="Trắc Nghiệm"
          style="height:52px;object-fit:contain;display:block;"
          @error="logoFailed = true"
        />
        <template v-if="logoFailed">
          <span class="rainbow">🌈</span><span>Trắc Nghiệm</span>
        </template>
      </router-link>

      <!-- Nav links (hidden on mobile) -->
      <nav>
        <ul class="top-nav">
          <li>
            <router-link :to="{ name: 'Home' }" style="color:#e07b1a;font-weight:600;">
              <i class="fa fa-home"></i> Trang Chủ
            </router-link>
          </li>
          <li>
            <a href="#">Đại học <i class="fa fa-caret-down"></i></a>
            <div class="dropdown">
              <a href="#">Bài tập trắc nghiệm Chứng khoán và thị trường chứng khoán</a>
              <a href="#">Bài tập trắc nghiệm Lịch sử các học thuyết kinh tế</a>
              <a href="#">Bài tập trắc nghiệm Phương pháp nghiên cứu khoa học</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Kinh tế học đại cương Online</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Quản trị kinh doanh quốc tế</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Tài chính doanh nghiệp Online</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Marketing căn bản Online</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Luật doanh nghiệp Online</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Kế toán tài chính Online</a>
              <a href="#">Bài tập, đề thi trắc nghiệm Tin học đại cương Online</a>
            </div>
          </li>
          <li>
            <a href="#">THPT <i class="fa fa-caret-down"></i></a>
            <div class="dropdown">
              <a href="#">Bài tập trắc nghiệm Toán lớp 12</a>
              <a href="#">Bài tập trắc nghiệm Lý lớp 12</a>
              <a href="#">Bài tập trắc nghiệm Hóa lớp 12</a>
              <a href="#">Bài tập trắc nghiệm Sinh lớp 12</a>
              <a href="#">Bài tập trắc nghiệm Sử lớp 12</a>
            </div>
          </li>
        </ul>
      </nav>

      <div class="topbar-right">
        <!-- Search -->
        <div class="search-box">
          <input type="text" placeholder="Tìm kiếm đề thi..." />
          <button><i class="fa fa-search"></i></button>
        </div>

        <!-- Social -->
        <div class="social-icons">
          <a href="#" class="fb"><i class="fab fa-facebook-f"></i></a>
          <a href="#" class="tw"><i class="fab fa-twitter"></i></a>
          <a href="#" class="yt"><i class="fab fa-youtube"></i></a>
        </div>

        <!-- Account box -->
        <div class="account-box">
          <div class="account-trigger">
            <i class="fa-regular fa-circle-user"></i>
            {{ isLoggedIn ? username : 'Tài khoản' }}
            <i class="fa-solid fa-caret-down"></i>
          </div>
          <div class="account-dropdown">
            <template v-if="isLoggedIn">
              <router-link :to="{ name: 'Home' }">
                <i class="fa-solid fa-house"></i>Trang làm bài
              </router-link>
              <router-link :to="{ name: 'Profile' }">
                <i class="fa-solid fa-user-gear"></i>Hồ sơ cá nhân
              </router-link>
              <router-link :to="{ name: 'Profile', query: { tab: 'history' } }">
                <i class="fa-solid fa-clock-rotate-left"></i>Lịch sử làm bài
              </router-link>
              <a href="#" @click.prevent="onLogout" style="color:#dc3545;">
                <i class="fa-solid fa-right-from-bracket"></i>Đăng xuất
              </a>
            </template>
            <template v-else>
              <router-link :to="{ name: 'Auth', query: { tab: 'register' } }">
                <i class="fa-solid fa-user-plus"></i>Đăng ký
              </router-link>
              <router-link :to="{ name: 'Auth', query: { tab: 'login' } }">
                <i class="fa-solid fa-right-to-bracket"></i>Đăng nhập
              </router-link>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- SUBNAV -->
  <div class="subnav">
    <div class="subnav-inner">
      <div class="subnav-links">
        <router-link :to="{ name: 'Home' }" :class="{ active: $route.name === 'Home' }">Trang Chủ</router-link>
        <a href="#">Kho Đề Thi</a>
        <router-link
          :to="{ name: 'Profile' }"
          :class="{ active: $route.name === 'Profile' || $route.name === 'History' }"
        >
          Hồ Sơ Của Tôi
        </router-link>
      </div>
    </div>
  </div>

  <!-- CLASSNAV -->
  <div class="classnav">
    <div class="classnav-inner">
      <a href="#">Lớp 1</a><a href="#">Lớp 2</a><a href="#">Lớp 3</a>
      <a href="#">Lớp 4</a><a href="#">Lớp 5</a><a href="#">Lớp 6</a>
      <a href="#">Lớp 7</a><a href="#">Lớp 8</a><a href="#">Lớp 9</a>
      <a href="#">Lớp 10</a><a href="#">Lớp 11</a><a href="#">Lớp 12</a>
      <a href="#">Đại Học</a><a href="#">Chứng Chỉ</a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'

const { isLoggedIn, username, logout } = useAuth()
const logoFailed = ref(false)

function onLogout() {
  if (confirm('Bạn có chắc chắn muốn đăng xuất không?')) {
    logout()
  }
}
</script>
