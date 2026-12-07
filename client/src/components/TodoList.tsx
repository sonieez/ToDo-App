import type { Todo } from "../types";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onDelete: (id: number) => void;
  onCheck: (id: number) => void;
}

export default function TodoList({ todos, onDelete, onCheck }: TodoListProps) {

  return(
    <ul>
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onDelete={onDelete} onCheck={onCheck}/>
      ))}
    </ul>
  )
}