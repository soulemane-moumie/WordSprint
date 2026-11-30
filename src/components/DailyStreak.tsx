import { useEffect, useState } from 'react'
import styles from './DailyStreak.module.css'

interface DailyWordCount {
  date: string
  wordcount: number
}

function formatDate(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

export default function DailyStreak() {
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    function loadStreak() {
      const savedWordCounts: DailyWordCount[] = JSON.parse(
        localStorage.getItem('wordCounts') ?? '[]',
      )
      const writingDays = new Set(
        savedWordCounts
          .filter(({ wordcount }) => wordcount > 0)
          .map(({ date }) => date),
      )
      const today = new Date()
      const streakStart = new Date(today)

      if (!writingDays.has(formatDate(streakStart))) {
        streakStart.setDate(streakStart.getDate() - 1)
      }

      let currentStreak = 0
      const date = new Date(streakStart)

      while (writingDays.has(formatDate(date))) {
        currentStreak += 1
        date.setDate(date.getDate() - 1)
      }

      setStreak(currentStreak)
    }

    loadStreak()
    window.addEventListener('word-count-updated', loadStreak)
    return () => window.removeEventListener('word-count-updated', loadStreak)
  }, [])

  return (
    <section className={styles.streak} aria-labelledby="daily-streak-title">
      <svg
        className={styles.star}
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="m12 2 2.9 6.1 6.7.9-4.9 4.7 1.2 6.7-5.9-3.2-5.9 3.2 1.2-6.7-4.9-4.7 6.7-.9L12 2Z" />
      </svg>
      <div className={styles.copy}>
        <h2 className={styles.title} id="daily-streak-title">
          Writing streak
        </h2>
        <p className={styles.count}>
          <strong>{streak}</strong> {streak === 1 ? 'day' : 'days'}
        </p>
      </div>
    </section>
  )
}
