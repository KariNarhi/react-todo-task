import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Mock } from "vitest";
import { v4 as uuidv4 } from "uuid";
import TodoItem from "../TodoItem";
import App from "../../App";
import type { SetTodos, Todo } from "../../types";

describe("<TodoItem /> UI tests", () => {
  beforeEach(() => {
    const todos = [
      { id: uuidv4(), name: "Learn React", complete: false },
      { id: uuidv4(), name: "Graduate from school", complete: false }
    ];
    render(<TodoItem todo={todos[0]} todos={todos} setTodos={vi.fn()} />);
  });

  it("should have todo text", () => {
    expect(
      screen.getByRole("heading", { level: 5, name: "Learn React" })
    ).toBeInTheDocument();
  });

  it("should have a complete button", () => {
    expect(screen.getByRole("button", { name: "Incomplete" })).toHaveClass(
      "btn-clear"
    );
  });

  it("should have a delete button", () => {
    expect(screen.getByRole("button", { name: "Delete" })).toHaveClass(
      "btn-delete"
    );
  });
});

describe("<TodoItem /> setTodos calls", () => {
  let todos: Todo[];
  let setTodos: Mock<SetTodos>;

  beforeEach(() => {
    todos = [
      { id: uuidv4(), name: "Learn React", complete: false },
      { id: uuidv4(), name: "Graduate from school", complete: false }
    ];
    setTodos = vi.fn();
  });

  it("should call setTodos with toggled item when status is clicked", async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={todos[0]} todos={todos} setTodos={setTodos} />);
    await user.click(screen.getByRole("button", { name: "Incomplete" }));
    expect(setTodos).toHaveBeenCalledTimes(1);
    const arg = setTodos.mock.calls[0][0];
    expect(arg).toHaveLength(2);
    expect(arg[0]).toMatchObject({ name: "Learn React", complete: true });
    expect(arg[1]).toMatchObject({
      name: "Graduate from school",
      complete: false
    });
  });

  it("should not mutate the original todo when status is clicked", async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={todos[0]} todos={todos} setTodos={setTodos} />);
    await user.click(screen.getByRole("button", { name: "Incomplete" }));
    expect(todos[0].complete).toBe(false);
    expect(setTodos.mock.calls[0][0][0]).not.toBe(todos[0]);
  });

  it("should call setTodos without the item when delete is clicked", async () => {
    const user = userEvent.setup();
    const [first, second] = todos;
    render(<TodoItem todo={first} todos={todos} setTodos={setTodos} />);
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(setTodos).toHaveBeenCalledTimes(1);
    expect(setTodos).toHaveBeenCalledWith([second]);
  });
});

describe("<TodoItem /> click event tests", () => {
  it("should toggle complete status when clicked", async () => {
    const user = userEvent.setup();
    render(<App />);
    const [firstButton] = screen.getAllByRole("button", { name: "Incomplete" });

    // from Incomplete to Complete
    await user.click(firstButton);
    expect(screen.getAllByRole("button", { name: "Complete" })).toHaveLength(1);

    // from Complete to Incomplete
    await user.click(screen.getByRole("button", { name: "Complete" }));
    expect(screen.queryByRole("button", { name: "Complete" })).toBeNull();
    expect(screen.getAllByRole("button", { name: "Incomplete" })).toHaveLength(
      5
    );
  });

  it("should delete item 'Learn React' when clicked", async () => {
    const user = userEvent.setup();
    render(<App />);
    // index 0 is the first item AKA "Learn React"
    await user.click(screen.getAllByRole("button", { name: "Delete" })[0]);
    expect(screen.queryByText("Learn React")).not.toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 5 })).toHaveLength(4);
  });
});
