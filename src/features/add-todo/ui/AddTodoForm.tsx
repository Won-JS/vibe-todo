import { FormEvent, useState } from 'react'
import './AddTodoForm.css'

interface AddTodoFormProps {
  onAdd: (text: string) => void
}

/** 새 할 일을 입력하고 추가하는 폼입니다. */
export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) {
      return
    }
    onAdd(trimmed)
    setText('')
  }

  return (
    <form className="add-todo" onSubmit={handleSubmit}>
      <label className="add-todo__label" htmlFor="todo-input">
        할 일 추가
      </label>
      <div className="add-todo__row">
        <input
          id="todo-input"
          className="add-todo__input"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="무엇을 해야 하나요?"
          autoComplete="off"
          maxLength={120}
        />
        <button className="add-todo__submit" type="submit" aria-label="할 일 추가">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M9 3.5v11M3.5 9h11"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </form>
  )
}
