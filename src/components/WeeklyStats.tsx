import { useEffect, useState } from 'react'
import styles from './WeeklyStats.module.css'

interface DailyWordCount {
  date: string
  wordcount: number
}

interface ChartDay extends DailyWordCount {
  label: string
}

function formatDate(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

export default function WeeklyStats() {
  const [days, setDays] = useState<ChartDay[]>([])

  useEffect(() => {
    function loadStats() {
      const savedWordCounts: DailyWordCount[] = JSON.parse(
        localStorage.getItem('wordCounts') ?? '[]',
      )
      const countsByDate = new Map(
        savedWordCounts.map(({ date, wordcount }) => [date, wordcount]),
      )
      const today = new Date()
      const recentDays = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today)
        date.setDate(today.getDate() - index)

        return {
          date: formatDate(date),
          label:
            index === 0
              ? 'Today'
              : date.toLocaleDateString(undefined, { weekday: 'long' }),
          wordcount: countsByDate.get(formatDate(date)) ?? 0,
        }
      })

      setDays(recentDays)
    }

    loadStats()
    window.addEventListener('word-count-updated', loadStats)
    return () => window.removeEventListener('word-count-updated', loadStats)
  }, [])

  const maxWordCount = Math.max(...days.map(({ wordcount }) => wordcount), 0)

  return (
    <section className={styles.stats}>
      <h2 className={styles.title}>weekly writing stats</h2>
      <ul className={styles.chart} aria-label="Word counts for the last seven days">
        {days.map(({ date, label, wordcount }) => (
          <li className={styles.row} key={date}>
            <span className={styles.day}>{label}</span>
            <div className={styles.track}>
              <div
                className={styles.bar}
                role="meter"
                aria-label={`${label}: ${wordcount} words`}
                aria-valuemin={0}
                aria-valuemax={maxWordCount || 1}
                aria-valuenow={wordcount}
                style={{
                  width: `${Math.max(
                    maxWordCount ? (wordcount / maxWordCount) * 100 : 0,
                    6,
                  )}%`,
                }}
              >
                {wordcount.toLocaleString()}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
