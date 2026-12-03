import { useState } from "react";
import type { Todo } from "./types";
import AddItemBar from "./components/AddItemBar";
import TodoItemList from "./components/TodoItemList";
import "./App.css";
import { v4 as uuidv4 } from "uuid";

const App = () => {
  // Initial state for todos
  const [todos, setTodos] = useState<Todo[]>([
    { id: uuidv4(), name: "Learn React", complete: false },
    { id: uuidv4(), name: "Graduate from school", complete: false },
    { id: uuidv4(), name: "Get a cool web development job", complete: false },
    { id: uuidv4(), name: "Learn more new technologies", complete: false },
    { id: uuidv4(), name: "Enjoy working life", complete: false },
  ]);

  return (
    <main className="todo-app">
      <h1 className="app-title text-center">Vice City To-Dos</h1>
      <section className="todo-panel">
        <TodoItemList todos={todos} setTodos={setTodos} />
        <AddItemBar todos={todos} setTodos={setTodos} />
      </section>
    </main>
  );
};

export default App;
