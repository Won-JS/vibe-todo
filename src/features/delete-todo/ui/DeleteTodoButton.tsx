import './DeleteTodoButton.css'

interface DeleteTodoButtonProps {
  onDelete: () => void
}

/** 할 일을 삭제하는 버튼입니다. */
export function DeleteTodoButton({ onDelete }: DeleteTodoButtonProps) {
  return (
    <button
      className="delete-todo"
      type="button"
      onClick={onDelete}
      aria-label="할 일 삭제"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M3.5 4.5h9M6.5 4.5V3.4c0-.5.4-.9.9-.9h1.2c.5 0 .9.4.9.9v1.1M12.2 4.5l-.4 7.4c0 .7-.6 1.3-1.3 1.3H5.5c-.7 0-1.3-.6-1.3-1.3l-.4-7.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
