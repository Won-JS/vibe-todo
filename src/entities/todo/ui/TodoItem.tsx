import type { Todo } from '../model/types'
import './TodoItem.css'

interface TodoItemProps {
  todo: Todo
}

/** 할 일 텍스트를 표시하는 엔티티 UI입니다. */
export function TodoItem({ todo }: TodoItemProps) {
  return (
    <p className={`todo-item ${todo.completed ? 'todo-item--done' : ''}`}>
      {todo.text}
    </p>
  )
}
