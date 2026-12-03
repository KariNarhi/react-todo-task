export interface Todo {
  readonly id: string;
  readonly name: string;
  readonly complete: boolean;
}

export type SetTodos = (todos: Todo[]) => void;
