import { useState, type FormEvent } from "react"
import styles from './WordCountInput.module.css'

interface DailyWordCount {
  date: string
  wordcount: number
}

export default function WordCountInput() {
  const [wordCount, setWordCount] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const submittedWordCount = Number(wordCount)
    const now = new Date()
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-')
    const wordCounts: DailyWordCount[] = JSON.parse(
      localStorage.getItem('wordCounts') ?? '[]',
    )
    const todayEntry = wordCounts.find((entry) => entry.date === date)

    if (todayEntry) {
      todayEntry.wordcount = submittedWordCount
    } else {
      wordCounts.push({ date, wordcount: submittedWordCount })
    }

    localStorage.setItem('wordCounts', JSON.stringify(wordCounts))
    window.dispatchEvent(new Event('word-count-updated'))
    console.log(submittedWordCount)
    setWordCount('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="word-count">
        How many words have you written today?
      </label>
      <div className={styles.inputRow}>
        <input
          className={styles.input}
          id="word-count"
          name="wordCount"
          type="number"
          min="0"
          step="1"
          inputMode="numeric"
          placeholder="e.g. 500"
          value={wordCount}
          onChange={(event) => setWordCount(event.target.value)}
          required
        />
        <button className={styles.button} type="submit">
          Log words
        </button>
      </div>
    </form>

)
}
