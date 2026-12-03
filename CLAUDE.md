# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Vite 8 + React 19 project (ESM, `"type": "module"`).

- `npm run dev` (or `npm start`) — dev server at http://localhost:3000
- `npm run build` — production build to `build/`
- `npm run preview` — serve the production build
- `npm test` — Vitest in watch mode
- `npx vitest run` — single non-interactive run
- `npx vitest run TodoItem -t "<test name>"` — run tests matching a file name/pattern, filtered by test name
- `npm run typecheck` — `tsc --noEmit` (strict; `npm run build` runs it first, so type errors fail the build)
- `npm run lint` — oxlint (config in `.oxlintrc.json`)

## Architecture

Small todo app with no backend or persistence. All state lives in a single `useState` array in `src/App.tsx` (`Todo` objects, ids from `uuid`), seeded with hardcoded items. `index.html` (project root) loads `src/main.tsx`, which mounts `App` with `createRoot` from `react-dom/client`. TypeScript (strict), with files containing JSX using `.tsx`; imports stay extensionless. Shared types live in `src/types.ts`: `Todo` (all fields `readonly`) and `SetTodos`. Never change a todo in place; always build a new object, as `TodoItem.changeStatus` does.

Components in `src/components/` don't own todo state. `App` passes both `todos` and `setTodos` down to `TodoItemList` (which renders one `TodoItem` per todo) and `AddItemBar`. Each component computes the next array itself (copy, mutate or splice, `setTodos(newArray)`). There are no callbacks like `onToggle` or `onDelete`, so changes to todo shape or behavior touch the component that performs the mutation.

Styling is a GTA VI "Vice City" theme. `src/gta-vi-theme.css` is a portable theme (CSS variables, `.app-title`, `.app-input`, `.btn-suggest`, `.btn-clear`) that needs Bootstrap 5 loaded first and the `app-body` class on `<body>`; don't edit it. App-specific styles (`.todo-app`, `.todo-panel`, `.todo-item`, `.btn-delete`) are in `src/App.css` and reuse the theme's variables. Bootstrap 5.3.9 (CSS only, from jsDelivr with SRI) and the Bebas Neue and Poppins fonts (Google Fonts) are loaded via links in `index.html`, not installed via npm.

## Testing

Tests are in `src/components/__tests__/` (plus `src/App.test.tsx`), using Vitest (jsdom, globals enabled, `test` block in `vite.config.ts`) with React Testing Library, `@testing-library/user-event`, and `vi.fn()` mocks passed as `setTodos`. `src/setupTests.ts` loads `@testing-library/jest-dom/vitest`. Tests query by role/text and assert on the args passed to the `setTodos` mock and on the `btn-suggest`, `btn-clear` and `btn-delete` classes, so keep the `todos`/`setTodos` prop contract when refactoring or the tests will break.
