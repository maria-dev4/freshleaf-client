'use client'

import { useCallback, useEffect, useState } from 'react'
import api from '@/lib/api'

export function useApi<T>(url: string | null) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(Boolean(url))
  const [failed, setFailed] = useState(false)

  const load = useCallback(
    async (silent = false) => {
      if (!url) return
      if (!silent) setLoading(true)
      setFailed(false)
      try {
        const res = await api.get(url)
        setData(res.data)
      } catch {
        setFailed(true)
      } finally {
        setLoading(false)
      }
    },
    [url]
  )

  useEffect(() => {
    load()
  }, [load])

  const reload = useCallback(() => load(true), [load])

  return { data, loading, failed, reload }
}