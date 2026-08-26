import type { Todo } from '@/entities/todo'
import './ToggleTodo.css'

interface ToggleTodoProps {
  todo: Todo
  onToggle: (id: string) => void
}

/** 할 일 완료 여부를 토글하는 체크박스입니다. */
export function ToggleTodo({ todo, onToggle }: ToggleTodoProps) {
  return (
    <button
      className={`toggle-todo ${todo.completed ? 'toggle-todo--done' : ''}`}
      type="button"
      onClick={() => onToggle(todo.id)}
      aria-label={todo.completed ? '완료 취소' : '할 일 완료'}
      aria-pressed={todo.completed}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path
          d="M2.5 7.2L5.4 10.1L11.5 3.8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
