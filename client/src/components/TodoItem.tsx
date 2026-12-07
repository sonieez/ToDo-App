import type { Todo } from "../types";

type TodoItemProps = {
  todo: Todo;
  onDelete: (id: number) => void;
  onCheck: (id: number) => void;
}

export default function TodoItem({ todo, onDelete, onCheck } : TodoItemProps) {

  return(
    <li>
      <input type="checkbox" onClick={() => onCheck(todo.id)} />
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  )
}