# React Todo App

A small todo list app built with React and TypeScript.

## Features

- Shows a list of todos, seeded with 5 example items.
- Add a todo from the input bar (empty input is ignored).
- Toggle a todo between Incomplete and Complete. The row turns from bisque to light green.
- Delete a todo.
- State lives only in memory, so todos reset on reload. There is no backend.

## Tech stack

- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/) 7 (strict)
- [Vite](https://vite.dev/) 8 for the dev server and production build
- [Bootstrap](https://getbootstrap.com/) 5.3.9 CSS, loaded from the jsDelivr CDN with SRI (not an npm package)
- A GTA VI-inspired "Vice City" theme (`src/gta-vi-theme.css`) with [Bebas Neue and Poppins](https://fonts.google.com/) from Google Fonts
- [uuid](https://github.com/uuidjs/uuid) for todo ids
- [Vitest](https://vitest.dev/) 5 with jsdom, [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/), user-event and jest-dom for testing
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Getting started

Requires Node `^22.22.2`, `^24.15` or `>=26` (the tightest range, set by jsdom and Vitest).

```sh
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                         | Description                                                   |
| ------------------------------ | ------------------------------------------------------------- |
| `npm run dev` (or `npm start`) | Starts the Vite dev server on port 3000                       |
| `npm run build`                | Type-checks, then builds the app for production into `build/` |
| `npm run preview`              | Serves the production build locally                           |
| `npm run typecheck`            | Runs `tsc --noEmit`                                           |
| `npm test`                     | Runs Vitest in watch mode                                     |
| `npm run lint`                 | Lints the code with oxlint                                    |

## Project structure

```
index.html              Loads Bootstrap, the fonts and src/main.tsx
src/
  main.tsx              Mounts <App /> with createRoot
  App.tsx               Owns the todos state
  App.test.tsx          App tests
  types.ts              Todo and SetTodos types
  components/
    TodoItemList.tsx    Renders one TodoItem per todo
    TodoItem.tsx        Toggle and delete for a single todo
    AddItemBar.tsx      Input and submit button for new todos
    __tests__/          Component tests
  gta-vi-theme.css      Portable Vice City theme
  App.css, index.css    App styles
  setupTests.ts         Loads the jest-dom matchers
vite.config.ts          Vite + Vitest config (port 3000, build/, jsdom, globals)
tsconfig.json           TypeScript config
.oxlintrc.json          oxlint config
```

`App` passes `todos` and `setTodos` down to its children. They build new arrays and objects and never change state in place.

## Testing

```sh
npm test                              # watch mode
npx vitest run                        # single run
npx vitest run TodoItem -t "toggle"   # filter by file and test name
```

There are 18 tests in 4 files, run in jsdom with Vitest globals enabled. The jest-dom matchers are loaded in `src/setupTests.ts`. They cover:

- **App:** it renders the 5 seeded items and the add bar.
- **AddItemBar:** it renders the input and Submit button, adding a todo works, and `setTodos` receives the new todo appended.
- **TodoItemList:** it renders one item per todo.
- **TodoItem:** it renders its text and buttons, and its `setTodos` calls toggle or delete the item without changing the original todo.
- **End to end through `<App />`:** toggling and deleting an item work.
