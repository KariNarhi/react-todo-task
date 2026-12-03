import { render, screen } from "@testing-library/react";
import App from "./App";

describe("<App/>", () => {
  it("should render without problems", () => {
    render(<App />);
  });

  it("should render the todo list with 5 items", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 5 })).toHaveLength(5);
  });

  it("should have an add item bar", () => {
    render(<App />);
    expect(screen.getByPlaceholderText("Add new todo")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });
});
