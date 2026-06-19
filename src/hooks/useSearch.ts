import { useState, useEffect } from 'react'
import type { Item } from '../types'

import { searchItems } from '../services/mockApi'

export interface UseSearchReturn {
  query: string
  setQuery: (q: string) => void
  results: Item[]
  isLoading: boolean
  error: string | null
}

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Item[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    const performSearch = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const data = await searchItems(query)
        if (!ignore) {
          setResults(data)
          setIsLoading(false)
        }
      } catch (err: any) {
        if (!ignore) {
          setError(err?.message || 'An error occurred')
          setIsLoading(false)
        }
      }
    }

    const timerId = setTimeout(() => {
      performSearch()
    }, 300)

    return () => {
      ignore = true
      clearTimeout(timerId)
    }
  }, [query])

  return { query, setQuery, results, isLoading, error }
}
