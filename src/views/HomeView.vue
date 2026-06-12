<template>
  <div class="page-wrapper">
    <AppHeader />

    <!-- START SCREEN -->
    <div v-if="screen === 'start'" class="hero-section" style="flex:1;">
      <div class="exam-card">
        <div class="exam-title">{{ QUIZ_NAME }}</div>
        <div class="exam-meta">
          <span><strong>Số câu:</strong> {{ questions.length }} câu</span>
          <span><strong>Thời gian:</strong> 50 phút</span>
          <span><strong>Hình thức:</strong> Trắc nghiệm</span>
        </div>
        <p class="exam-scope">
          <strong>Phạm vi kiến thức:</strong> Trắc nghiệm tính cách MBTI
        </p>
        <div style="margin-bottom:12px;font-size:14px;color:#555;">
          Tổng số câu hỏi: <strong id="start-total-count">{{ questions.length }}</strong>
        </div>
        <button class="btn-start" @click="startQuiz">BẮT ĐẦU LÀM BÀI</button>
      </div>
    </div>

    <!-- QUIZ SCREEN -->
    <div v-else-if="screen === 'quiz'" style="flex:1;padding:32px 24px;background:#f8f9fa;">
      <div style="max-width:900px;margin:0 auto;">
        <!-- Timer & Progress header -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;background:#fff;padding:16px 24px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
          <div style="font-size:15px;font-weight:600;color:#333;">
            <i class="fa fa-question-circle" style="color:#e07b1a;margin-right:6px;"></i>
            Câu hỏi {{ currentIndex + 1 }} / {{ questions.length }}
          </div>
          <div style="font-size:15px;font-weight:700;" :style="{ color: timeLeft <= 300 ? '#d9534f' : '#333' }">
            <i class="fa fa-clock" style="margin-right:6px;"></i>{{ formattedTime }}
          </div>
          <div style="font-size:14px;color:#666;">
            {{ currentIndex }} / {{ questions.length }} Câu
          </div>
        </div>

        <!-- Progress grid -->
        <div
          style="display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px;margin-bottom:24px;"
        >
          <div
            v-for="(_, i) in questions"
            :key="i"
            class="progress-box"
            :class="{
              current: i === currentIndex,
              answered: userAnswers[i] !== null && userAnswers[i] !== 'SKIPPED' && userAnswers[i] !== 'TIMEOUT',
              skipped: userAnswers[i] === 'SKIPPED' || userAnswers[i] === 'TIMEOUT',
            }"
          >
            {{ i + 1 }}
          </div>
        </div>

        <!-- Question card -->
        <div style="background:#fff;border-radius:8px;padding:28px 32px;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
          <p style="font-size:16px;font-weight:600;color:#10265f;margin-bottom:20px;line-height:1.5;">
            {{ currentQuestion.text }}
          </p>
          <div>
            <label
              v-for="(opt, oi) in currentQuestion.options"
              :key="oi"
              style="display:block;border:1px solid #e2e8f0;padding:14px 18px;margin-bottom:12px;border-radius:6px;cursor:pointer;transition:all 0.2s;background:#fdfdfd;"
              :style="selectedOption === oi ? 'background:#fffcf7;border-color:#e07b1a;' : ''"
              @mouseover="e => { if (selectedOption !== oi) e.currentTarget.style.background='#fffcf7'; e.currentTarget.style.borderColor='#ffcc99' }"
              @mouseout="e => { if (selectedOption !== oi) { e.currentTarget.style.background='#fdfdfd'; e.currentTarget.style.borderColor='#e2e8f0' } }"
            >
              <input
                type="radio"
                :name="'q-' + currentIndex"
                :value="oi"
                v-model="selectedOption"
                style="margin-right:12px;transform:scale(1.15);accent-color:#e07b1a;"
              />
              {{ opt }}
            </label>
          </div>

          <div style="margin-top:24px;display:flex;align-items:center;">
            <button class="btn-skip" @click="skipQuestion">Bỏ qua câu này</button>
            <button class="btn-confirm" @click="confirmNext">Xác Nhận & Câu Tiếp</button>
          </div>
        </div>
      </div>
    </div>

    <!-- RESULT SCREEN -->
    <div v-else-if="screen === 'result'" style="flex:1;padding:32px 24px;background:#f8f9fa;">
      <div style="max-width:700px;margin:0 auto;background:#fff;border-radius:10px;padding:36px;box-shadow:0 4px 20px rgba(0,0,0,0.08);text-align:center;">
        <div style="font-size:48px;margin-bottom:16px;">🎉</div>
        <h2 style="font-size:22px;font-weight:700;color:#10265f;margin-bottom:16px;">Nộp Bài Thành Công!</h2>
        <p style="font-size:15px;color:#555;line-height:1.7;margin-bottom:20px;" v-html="resultMessage"></p>

        <div class="time-report-container" style="text-align:left;">
          <h4><i class="fa fa-list" style="margin-right:8px;"></i>Báo Cáo Chi Tiết</h4>
          <ul class="time-report-list">
            <li v-for="(ans, i) in userAnswers" :key="i" class="time-report-item">
              <strong>Câu hỏi {{ i + 1 }}:</strong>
              <span
                v-if="ans === 'SKIPPED' || ans === 'TIMEOUT'"
                class="text-danger"
              >Bỏ qua / Không làm ({{ timeSpent[i] }} giây)</span>
              <span v-else class="text-success">Đã hoàn thành ({{ timeSpent[i] }} giây)</span>
            </li>
          </ul>
        </div>

        <div style="margin-top:28px;display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
          <router-link
            :to="{ name: 'Profile', query: { tab: 'history' } }"
            style="background:#5c3d8f;color:#fff;padding:12px 28px;border-radius:6px;font-weight:600;font-size:14px;"
          >
            <i class="fa fa-clock-rotate-left" style="margin-right:6px;"></i>Xem Lịch Sử
          </router-link>
          <button
            @click="screen = 'start'; resetQuiz()"
            style="background:#e07b1a;color:#fff;border:none;padding:12px 28px;border-radius:6px;font-weight:600;font-size:14px;cursor:pointer;"
          >
            <i class="fa fa-rotate-right" style="margin-right:6px;"></i>Làm Lại
          </button>
        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useAuth } from '@/composables/useAuth'
import { useQuizHistory } from '@/composables/useQuizHistory'
import { questions, QUIZ_NAME, TOTAL_EXAM_TIME } from '@/data/questions'

const router = useRouter()
const { requireAuth, currentUser } = useAuth()
const { saveResult } = useQuizHistory()

// Guard: redirect if not logged in
if (!requireAuth()) {
  // requireAuth pushes to Auth route
}

const screen = ref('start')
const currentIndex = ref(0)
const selectedOption = ref(null)
const userAnswers = ref(new Array(questions.length).fill(null))
const timeSpent = ref(new Array(questions.length).fill(0))
const timeLeft = ref(TOTAL_EXAM_TIME)
let timerInterval = null

const currentQuestion = computed(() => questions[currentIndex.value])

const formattedTime = computed(() => {
  const m = Math.floor(timeLeft.value / 60)
  const s = timeLeft.value % 60
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')
})

const resultMessage = ref('')

function startQuiz() {
  screen.value = 'quiz'
  currentIndex.value = 0
  selectedOption.value = null
  userAnswers.value = new Array(questions.length).fill(null)
  timeSpent.value = new Array(questions.length).fill(0)
  timeLeft.value = TOTAL_EXAM_TIME
  startTimer()
}

function startTimer() {
  clearInterval(timerInterval)
  timerInterval = setInterval(() => {
    timeLeft.value--
    if (currentIndex.value < questions.length) {
      timeSpent.value[currentIndex.value]++
    }
    if (timeLeft.value <= 0) {
      clearInterval(timerInterval)
      alert('Đã hết thời gian 50 phút làm bài! Hệ thống tự động khóa đề và nộp bài.')
      for (let i = 0; i < questions.length; i++) {
        if (userAnswers.value[i] === null) userAnswers.value[i] = 'TIMEOUT'
      }
      finishQuiz()
    }
  }, 1000)
}

function skipQuestion() {
  userAnswers.value[currentIndex.value] = 'SKIPPED'
  goNext()
}

function confirmNext() {
  if (selectedOption.value === null) {
    alert("Vui lòng lựa chọn một phương án trước khi bấm Xác Nhận, hoặc click chọn 'Bỏ qua câu này'!")
    return
  }
  userAnswers.value[currentIndex.value] = selectedOption.value
  goNext()
}

function goNext() {
  selectedOption.value = null
  if (currentIndex.value + 1 >= questions.length) {
    finishQuiz()
  } else {
    currentIndex.value++
  }
}

function finishQuiz() {
  clearInterval(timerInterval)
  screen.value = 'result'

  const completedCount = userAnswers.value.filter(
    a => a !== null && a !== 'TIMEOUT' && a !== 'SKIPPED'
  ).length

  const timeUsed = TOTAL_EXAM_TIME - timeLeft.value
  const minutes = Math.floor(timeUsed / 60)
  const seconds = timeUsed % 60
  const durationText = `${minutes} phút ${seconds} giây`

  resultMessage.value = `Toàn bộ dữ liệu bài thi đã được ghi nhận thành công.<br>
    Bạn đã trả lời được: <strong>${completedCount} / ${questions.length} câu</strong>
    (Có ${questions.length - completedCount} câu bị bỏ qua hoặc chưa kịp làm).`

  // Save to history
  if (currentUser.value) {
    saveResult({
      username: currentUser.value.username,
      quizName: QUIZ_NAME,
      score: completedCount,
      total: questions.length,
      duration: durationText,
    })
  }
}

function resetQuiz() {
  clearInterval(timerInterval)
  currentIndex.value = 0
  selectedOption.value = null
  userAnswers.value = new Array(questions.length).fill(null)
  timeSpent.value = new Array(questions.length).fill(0)
  timeLeft.value = TOTAL_EXAM_TIME
}

onUnmounted(() => clearInterval(timerInterval))
</script>
