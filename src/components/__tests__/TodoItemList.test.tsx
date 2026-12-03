import { render, screen } from "@testing-library/react";
import { v4 as uuidv4 } from "uuid";
import TodoItemList from "../TodoItemList";

describe("<TodoItemList />", () => {
  const todos = [
    { id: uuidv4(), name: "Learn React", complete: false },
    { id: uuidv4(), name: "Graduate from school", complete: false }
  ];

  it("should render without problems", () => {
    render(<TodoItemList todos={todos} setTodos={vi.fn()} />);
  });

  it("should have 2 TodoItem components", () => {
    render(<TodoItemList todos={todos} setTodos={vi.fn()} />);
    expect(screen.getAllByRole("heading", { level: 5 })).toHaveLength(2);
  });
});
