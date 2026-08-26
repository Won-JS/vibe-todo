import { useState } from 'react'
import { generateId } from '@/shared/lib/generateId'
import { loadTodos, saveTodos } from './storage'
import type { Todo } from './types'

/** 할 일 목록을 LocalStorage와 동기화하며 추가·완료·삭제를 제공합니다. */
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)

  // 상태를 바꾼 직후 LocalStorage에 바로 저장합니다.
  const updateTodos = (updater: (prev: Todo[]) => Todo[]) => {
    setTodos((prev) => {
      const next = updater(prev)
      saveTodos(next)
      return next
    })
  }

  const addTodo = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) {
      return
    }

    const next: Todo = {
      id: generateId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    }

    updateTodos((prev) => [next, ...prev])
  }

  const toggleTodo = (id: string) => {
    updateTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id: string) => {
    updateTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  return { todos, addTodo, toggleTodo, deleteTodo }
}
