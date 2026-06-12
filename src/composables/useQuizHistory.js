// src/composables/useQuizHistory.js

export function useQuizHistory() {
  function getAll() {
    try {
      return JSON.parse(localStorage.getItem('quizHistory')) || []
    } catch {
      return []
    }
  }

  function getForUser(username) {
    return getAll().filter(item => item.username === username)
  }

  function saveResult({ username, quizName, score, total, duration }) {
    const all = getAll()
    all.push({
      username,
      quizName,
      date: new Date().toLocaleString('vi-VN'),
      score,
      total,
      duration,
    })
    localStorage.setItem('quizHistory', JSON.stringify(all))
  }

  return { getAll, getForUser, saveResult }
}
