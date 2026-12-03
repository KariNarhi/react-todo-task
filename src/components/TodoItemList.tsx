import TodoItem from "./TodoItem";
import type { SetTodos, Todo } from "../types";

interface TodoItemListProps {
  todos: Todo[];
  setTodos: SetTodos;
}

const TodoItemList = ({ todos, setTodos }: TodoItemListProps) => {
  const items: React.JSX.Element[] = [];

  // Create todo item list
  todos.forEach(todo => {
    items.push(
      <TodoItem key={todo.id} todo={todo} todos={todos} setTodos={setTodos} />
    );
  });

  return items;
};

export default TodoItemList;
