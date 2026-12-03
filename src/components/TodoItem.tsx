import type { SetTodos, Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  todos: Todo[];
  setTodos: SetTodos;
}

const TodoItem = ({ todo, todos, setTodos }: TodoItemProps) => {
  // Toggle button text and item styling change based on todo.complete state
  const text = todo.complete ? "Complete" : "Incomplete";
  const done = todo.complete ? " is-complete" : "";

  // Change completed status for clicked item
  const changeStatus = (id: string) => {
    setTodos(
      todos.map(t => (t.id === id ? { ...t, complete: !t.complete } : t))
    );
  };

  // Remove todo item
  const deleteItem = (id: string) => {
    const newTodos = [...todos];

    var removeIndex = newTodos
      .map(todo => {
        return todo.id;
      })
      .indexOf(id);

    newTodos.splice(removeIndex, 1);

    setTodos(newTodos);
  };

  return (
    <div className={`todo-item${done}`}>
      <h5 className="todo-name">{todo.name}</h5>
      <button
        className={`btn btn-clear${done}`}
        aria-pressed={todo.complete}
        onClick={() => changeStatus(todo.id)}
      >
        {text}
      </button>
      <button
        className="btn btn-delete"
        onClick={() => deleteItem(todo.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
