import { useTodos } from '@/entities/todo'
import { AddTodoForm } from '@/features/add-todo'
import { TodoList } from '@/widgets/todo-list'
import './TodoPage.css'

/** 할 일 앱의 메인 페이지입니다. */
export function TodoPage() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()

  return (
    <main className="todo-page">
      <section className="todo-page__card">
        <header className="todo-page__header">
          <p className="todo-page__eyebrow">Vibe Todo</p>
          <h1 className="todo-page__title">할 일</h1>
          <p className="todo-page__subtitle">오늘 해야 할 일을 차분하게 정리해 보세요</p>
        </header>
        <AddTodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </section>
    </main>
  )
}
