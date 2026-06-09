import { useState, useEffect } from 'react'
import type { SurveyResponse } from '../types'

function parseCSV(text: string): SurveyResponse[] {
  const lines = text.trim().split('\n')
  // skip header
  return lines.slice(1).map((line) => {
    // handle quoted fields that may contain commas
    const cols: string[] = []
    let current = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === '"') {
        inQuotes = !inQuotes
      } else if (ch === ',' && !inQuotes) {
        cols.push(current.trim())
        current = ''
      } else {
        current += ch
      }
    }
    cols.push(current.trim())

    return {
      respondent_id: cols[0] ?? '',
      satisfaction: parseInt(cols[1] ?? '0', 10),
      nps: parseInt(cols[2] ?? '0', 10),
      category: cols[3] ?? '',
      delivery: cols[4] ?? '',
      improvement: cols[5] ?? '',
    }
  }).filter((r) => r.respondent_id !== '')
}

export function useResponses() {
  const [data, setData] = useState<SurveyResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/responses.csv')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load responses.csv (${res.status})`)
        return res.text()
      })
      .then((text) => {
        setData(parseCSV(text))
        setLoading(false)
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : String(err))
        setLoading(false)
      })
  }, [])

  return { data, loading, error }
}
