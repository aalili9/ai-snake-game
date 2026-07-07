import { useEffect, useState } from 'react'

export function useLocalStorage(key: string, initialValue: number) {
  const [value, setValue] = useState(() => {
    const stored = window.localStorage.getItem(key)
    return stored ? Number(stored) : initialValue
  })

  useEffect(() => {
    window.localStorage.setItem(key, String(value))
  }, [key, value])

  return [value, setValue] as const
}
