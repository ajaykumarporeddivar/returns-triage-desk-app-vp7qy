'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Custom hook for SSR-safe localStorage access.
 * The value is initially read from state and updated from localStorage on mount.
 */
export function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(initial)

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const item = window.localStorage.getItem(key)
        if (item) {
          setValue(JSON.parse(item))
        }
      }
    } catch (error) {
      console.error('Error reading from localStorage', error)
    }
  }, [key])

  const setStoredValue = useCallback(
    (newValue: T) => {
      try {
        setValue(newValue)
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(newValue))
        }
      } catch (error) {
        console.error('Error writing to localStorage', error)
      }
    },
    [key]
  )

  return [value, setStoredValue]
}

/**
 * Custom hook for filtering an array of items by search string and status.
 *
 * @param items The array of items to filter.
 * @param fields The keys of the item objects to search within (case-insensitive).
 * @returns An object containing the filtered items, search string, setter for search, status string, and setter for status.
 */
export function useFilter<T extends Record<string, unknown>>(
  items: T[],
  fields: (keyof T)[]
): {
  filtered: T[]
  search: string
  setSearch: (s: string) => void
  status: string
  setStatus: (s: string) => void
} {
  const [search, setSearch] = useState<string>('')
  const [status, setStatus] = useState<string>('')

  const filtered = items.filter((item) => {
    const matchesSearch =
      search === '' ||
      fields.some((field) =>
        String(item[field]).toLowerCase().includes(search.toLowerCase())
      )

    const matchesStatus = status === '' || (item.status as string) === status

    return matchesSearch && matchesStatus
  })

  return { filtered, search, setSearch, status, setStatus }
}

/**
 * Custom hook for managing modal state.
 * @returns An object containing `isOpen`, `open` function, `close` function, and `activeItem`.
 */
export function useModal<T = unknown>(): {
  isOpen: boolean
  open: (item?: T) => void
  close: () => void
  activeItem: T | null
} {
  const [isOpen, setIsOpen] = useState(false)
  const [activeItem, setActiveItem] = useState<T | null>(null)

  const open = useCallback((item?: T) => {
    setActiveItem(item ?? null)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    setActiveItem(null)
  }, [])

  return { isOpen, open, close, activeItem }
}

/**
 * Custom hook for displaying transient toast messages.
 * Messages auto-hide after 2.5 seconds.
 */
export function useDemoToast(): {
  message: string
  type: 'success' | 'error' | 'info'
  visible: boolean
  show: (msg: string, type?: 'success' | 'error' | 'info') => void
} {
  const [message, setMessage] = useState('')
  const [type, setType] = useState<'success' | 'error' | 'info'>('info')
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const show = useCallback((msg: string, toastType: 'success' | 'error' | 'info' = 'info') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    setMessage(msg)
    setType(toastType)
    setVisible(true)
    timerRef.current = setTimeout(() => {
      setVisible(false)
      setMessage('')
    }, 2500)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return { message, type, visible, show }
}