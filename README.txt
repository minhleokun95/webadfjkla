Cấu trúc file
quiz-vue/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js
    ├── App.vue
    ├── assets/
    │   └── main.css              ← Tất cả CSS gốc gom vào đây
    ├── components/
    │   ├── AppHeader.vue         ← Header + subnav + classnav (dùng chung)
    │   └── AppFooter.vue         ← Footer + map (dùng chung)
    ├── composables/
    │   ├── useAuth.js            ← Logic đăng nhập/đăng ký/cập nhật hồ sơ
    │   └── useQuizHistory.js     ← Lịch sử làm bài (localStorage)
    ├── data/
    │   └── questions.js          ← 8 câu hỏi MBTI + hằng số thời gian
    ├── router/
    │   └── index.js              ← Vue Router 4 (hash mode)
    └── views/
        ├── AuthView.vue          ← Untitled.html (đăng ký + đăng nhập)
        ├── HomeView.vue          ← Untitled-1.html (làm bài thi)
        ├── ProfileView.vue       ← profile.html (thông tin + lịch sử tab)
        └── HistoryView.vue       ← History.html (lịch sử standalone)