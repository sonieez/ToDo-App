import { useState } from 'react'
import './App.css'
import type { Todo } from './types';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState<Todo[]>(
    [{"id":2,"text":"Todo2","isDone":false,"createdAt":"2026-12-06T11:00:43.713Z"},
      {"id":1,"text":"Todo1","isDone":false,"createdAt":"2026-12-06T10:59:54.671Z"}]
  );
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editText, setEditText] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);


  function handleDelete(id: number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function handleCheck(id: number) {
    setTodos(todos.map((t) => {
      if (t.id === id) {
        return { ...t, isDone: !t.isDone }
      }
      return t;
    }))
  }

  return(
    <div>
      <h1>Todos</h1>
      {loading ? 'Loading...' : error ? error : todos.length === 0 ? 'No todos yet' :
        <TodoList todos={todos} onDelete={handleDelete} onCheck={handleCheck} />
      }
    </div>
  )
}

export default App
