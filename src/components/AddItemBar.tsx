import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { v4 as uuidv4 } from "uuid";
import type { SetTodos, Todo } from "../types";

interface AddItemBarProps {
  todos: Todo[];
  setTodos: SetTodos;
}

const AddItemBar = ({ todos, setTodos }: AddItemBarProps) => {
  const [newTodoName, setNewTodoName] = useState("");

  // Add new todo item on submit
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Add item only if input is not empty
    if (newTodoName !== "") {
      var newTodos = todos.slice();
      newTodos.push({
        id: uuidv4(),
        name: newTodoName,
        complete: false
      });

      setTodos(newTodos);
      setNewTodoName("");
    }
  };

  // Set name for the new todo item
  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setNewTodoName(event.target.value);
  };

  return (
    <form
      className="d-flex gap-2 mt-3"
      onSubmit={onSubmit}
    >
      <input
        className="form-control app-input"
        aria-label="New todo"
        placeholder="Add new todo"
        value={newTodoName}
        onChange={onChange}
      />
      <button className="btn btn-suggest px-4" type="submit" value="Submit">
        Submit
      </button>
    </form>
  );
};

export default AddItemBar;
