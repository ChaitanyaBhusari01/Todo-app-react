import { useState } from "react";
import "./App.css"; // make sure this imports Tailwind directives
import TodoDisplay from "./components/TodoDisplay";
import TodoForm from "./components/TodoForm";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prevTodos) => [
      ...prevTodos,
      { ...todo, id: Date.now(), status: "waiting" }, // use "waiting" to match display badges
    ]);
  };

  const updateTodo = (id, newStatus) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, status: newStatus } : todo))
    );
  };

  const removeTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center py-10 px-4">
      <div className="w-full max-w-5xl">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-semibold text-slate-900">Todo App</h1>
          <p className="text-sm text-slate-600 mt-1">Manage your tasks efficiently</p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TodoForm onAdd={addTodo} />
          <TodoDisplay todos={todos} onUpdate={updateTodo} onRemove={removeTodo} />
        </main>
      </div>
    </div>
  );
}

export default App;
