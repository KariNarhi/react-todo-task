import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../../App";
import AddItemBar from "../AddItemBar";

describe("<AddItemBar/> UI tests", () => {
  beforeEach(() => {
    render(<AddItemBar todos={[]} setTodos={vi.fn()} />);
  });

  it("should have an input box", () => {
    expect(screen.getByPlaceholderText("Add new todo")).toBeInTheDocument();
  });

  it("should have a submit button", () => {
    expect(screen.getByRole("button", { name: "Submit" })).toHaveClass(
      "btn-suggest"
    );
  });

  it("should have a submit button text", () => {
    expect(screen.getByRole("button")).toHaveTextContent("Submit");
  });
});

describe("<AddItemBar/> event test", () => {
  it("should submit new todo on submit", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText("Add new todo"), "New Todo");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(
      screen.getByRole("heading", { level: 5, name: "New Todo" })
    ).toBeInTheDocument();
  });

  it("should call setTodos with the new todo appended", async () => {
    const user = userEvent.setup();
    const setTodos = vi.fn();
    render(<AddItemBar todos={[]} setTodos={setTodos} />);
    await user.type(screen.getByPlaceholderText("Add new todo"), "New Todo");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(setTodos).toHaveBeenCalledTimes(1);
    expect(setTodos.mock.calls[0][0]).toEqual([
      { id: expect.any(String), name: "New Todo", complete: false }
    ]);
  });
});
