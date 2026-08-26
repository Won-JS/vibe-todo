import { useMemo, useState } from 'react'
import { TodoItem, type Todo } from '@/entities/todo'
import { DeleteTodoButton } from '@/features/delete-todo'
import { ToggleTodo } from '@/features/toggle-todo'
import './TodoList.css'

type Filter = 'all' | 'active' | 'completed'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'active', label: '진행 중' },
  { id: 'completed', label: '완료' },
]

/** 할 일 목록과 필터, 빈 상태를 보여주는 위젯입니다. */
export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  const [filter, setFilter] = useState<Filter>('all')

  const remainingCount = todos.filter((todo) => !todo.completed).length

  const visibleTodos = useMemo(() => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed)
    }
    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed)
    }
    return todos
  }, [filter, todos])

  return (
    <section className="todo-list">
      <div className="todo-list__meta">
        <p className="todo-list__count">
          {todos.length === 0 ? '아직 할 일이 없어요' : `${remainingCount}개 남음`}
        </p>
        <div className="todo-list__filters" role="tablist" aria-label="할 일 필터">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              className={`todo-list__filter ${filter === item.id ? 'is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {visibleTodos.length === 0 ? (
        <div className="todo-list__empty">
          <p>{emptyMessage(filter, todos.length)}</p>
        </div>
      ) : (
        <ul className="todo-list__items">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className="todo-row">
              <ToggleTodo todo={todo} onToggle={onToggle} />
              <TodoItem todo={todo} />
              <DeleteTodoButton onDelete={() => onDelete(todo.id)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function emptyMessage(filter: Filter, total: number): string {
  if (total === 0) {
    return '할 일을 추가해 보세요'
  }
  if (filter === 'active') {
    return '진행 중인 할 일이 없습니다'
  }
  if (filter === 'completed') {
    return '완료한 할 일이 없습니다'
  }
  return '표시할 할 일이 없습니다'
}
