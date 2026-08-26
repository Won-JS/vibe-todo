import { TODO_STORAGE_KEY } from '@/shared/config/constants'
import { loadFromStorage, saveToStorage } from '@/shared/lib/storage'
import type { Todo } from './types'

function isTodo(value: unknown): value is Todo {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const item = value as Partial<Todo>
  return (
    typeof item.id === 'string' &&
    typeof item.text === 'string' &&
    typeof item.completed === 'boolean' &&
    typeof item.createdAt === 'number'
  )
}

/** LocalStorage에서 할 일 목록을 불러옵니다. */
export function loadTodos(): Todo[] {
  const data = loadFromStorage<unknown>(TODO_STORAGE_KEY, [])
  if (!Array.isArray(data)) {
    return []
  }
  return data.filter(isTodo)
}

/** 할 일 목록을 LocalStorage에 저장합니다. */
export function saveTodos(todos: Todo[]): void {
  saveToStorage(TODO_STORAGE_KEY, todos)
}
