# FleetCheck React and TypeScript Training Project
This project gives you a template app, with tasks and resource links that will help you get to grips with React and TypeScript.

# Installation

### Installation
- First, install Node.js, which includes the Node package manager (npm).
- Pull the latest version of main and create your own branch to complete the tasks on. Please leave main unchanged so that others can start with a nearly blank canvas.
- Open your repo folder in the console and run `npm install` to install the npm packages that this project uses. Check the list in package.json before installing to see the packages and their versions.

### Running the Project
- You're now ready to run the project!
- Go back into package.json and look at the "scripts" object. These are the commands you can run to use the dev tools in this project.
- To run one, go back to your console (in the repo folder that contains package.json) and type `npm run {your-command}`, for example `npm run dev`.
- The project uses [Vite](https://vite.dev/guide/) to run and build the app. The commands you'll need are:
  - `dev` (or `launch`): starts the Vite dev server at http://localhost:5173 and opens it in your browser. Leave it running while you work. When you save a file, the page updates straight away. This is the only server you need for Tasks 0 to 15.
  - `build`: checks for TypeScript errors, then builds the app into the `dist` folder. Vite doesn't check types while `dev` is running, so run this to see every TypeScript error. VS Code also underlines them as you type.
  - `preview`: builds the app and serves the built version, so you can check it works as it would in production.
  - `serve`: starts the Express API server at http://localhost:3000. You only need it for the stretch task "Load tasks from an API". Run it in a second console, and keep `npm run dev` running in the first. Always open the app at http://localhost:5173, not port 3000: Vite passes any request that starts with `/api` on to Express.

# Learning Tasks

These tasks take you through the fundamentals of React, one concept at a time. Each one builds on the last, so do them in order.

## Before you start

### How to work through the tasks
- Work on your own branch (see Installation).
- Read the **Read first** links before you start each task. The tasks assume you've read them.
- Commit after each task, so you can look back at how your code changed.
- Optional: open a draft pull request at the end of each stage and ask a colleague to review it.
- The app hot reloads. While `npm run dev` is running, saving a file updates the page and keeps your component state, so tasks you've added stay on screen. If the page looks out of step after a bigger change, such as adding or removing hooks, refresh the browser.
- The browser doesn't show TypeScript errors. Check VS Code's Problems panel, or run `npm run build`.
- Install [React Developer Tools](https://react.dev/learn/react-developer-tools) in your browser. It lets you inspect each component's props and state.

### General resources
- [Learn React](https://react.dev/learn): the official React tutorial. Read [Describing the UI](https://react.dev/learn/describing-the-ui) before Stage 1.
- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Using TypeScript with React](https://react.dev/learn/typescript)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html): start here if you know C#.
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [npm Documentation](https://docs.npmjs.com/)

## Tasks

Each task has a goal, links to read first, and a **Done when** checklist so you know when you've finished. **Watch out** notes flag common traps. **Stretch** items are optional.

---

### Stage 0: Orientation

#### Task 0: Explore the app
**Goal:** Understand how the app fits together before you change it.

**Read first:** [Your First Component](https://react.dev/learn/your-first-component), [Importing and Exporting Components](https://react.dev/learn/importing-and-exporting-components), [Rendering Lists](https://react.dev/learn/rendering-lists), [Thinking in React](https://react.dev/learn/thinking-in-react)

**Steps:**
1. Run the app and add a few tasks.
2. Start in `src/main.tsx`, which puts `App` on the page and loads the CSS. Then, in `src/app.tsx`, follow "Add Task" from the button click, through `addTask`, to where `TaskList` and `TaskListItem` show the new task.
3. Open React Developer Tools and select each component to see its props and state.

**Done when you can answer:**
-  Which component owns the `tasks` list, and how do the child components change it?
-  Why does `TaskListItem` keep its own copy of the task name in `taskName` state?
-  Why does each `<li>` in `TaskList` need a `key`?

---

### Stage 1: Components, props and TypeScript

#### Task 1: Add a footer
**Goal:** Add a footer that is always visible, like the header. Style it however you like.

**Read first:** [Your First Component](https://react.dev/learn/your-first-component), [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component), [Conditional Rendering](https://react.dev/learn/conditional-rendering)

**Done when:**
-  The header and the footer are each in their own component file in `src/components`.
-  The footer stays at the bottom of the window, and the task list scrolls between the header and the footer.
-  The footer shows the number of tasks, passed to it as a prop.
-  When there are no tasks, the footer says "No tasks" rather than "0 tasks".

**Watch out:** `.body` in `src/app.css` has a fixed `height: 85vh`. You'll need to change the layout to make room for the footer.

#### Task 2: Name your prop types
**Goal:** Make component props easier to read and reuse by giving their types names.

**Read first:** [Using TypeScript with React](https://react.dev/learn/typescript), [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)

**Done when:**
-  `TaskList` and `TaskListItem` use named prop types, for example `TaskListProps`, instead of the inline object types they use now.
-  Your header and footer components have named prop types too, if they take props.
-  `npm run build` finishes with no errors.

**Watch out:** TypeScript checks types by their shape, not their name. Two types with the same properties are interchangeable, which isn't true in C#. The TypeScript for Java/C# page explains this.

---

### Stage 2: State, events and refs

#### Task 3: Add a task name input
**Goal:** Let users type a name for each new task, rather than every task being called "New Task".

**Read first:** [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state), [`<input>`](https://react.dev/reference/react-dom/components/input), [`<form>`](https://react.dev/reference/react-dom/components/form), [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot), [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates), [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)

**Done when:**
-  The header has a text input and an Add button inside a `<form>`.
-  The input is controlled: its value comes from state, and `onChange` updates that state.
-  Pressing Enter or clicking Add adds the task and clears the input.
-  You can't add a task with an empty name.
-  `addTask`, `deleteTask` and `editTask` in `app.tsx` all use updater functions, for example `setTasks(prev => [...prev, newTask])`.

**Watch out:**
- `setTasks([...tasks, newTask])` uses `tasks` as it was when this render started. If two updates happen before the next render, one is lost. "State as a Snapshot" explains why. The new task's ID comes from `lastTaskId` in the same way.
- If you use `onSubmit`, call `e.preventDefault()` or the browser will reload the page. The `<form>` page also shows React's `action` prop, which handles this for you.

#### Task 4: Focus the input when editing
**Goal:** When you click Edit, the task name input gets focus so you can start typing straight away.

**Read first:** [Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs), [useRef: Manipulating the DOM with a ref](https://react.dev/reference/react/useRef#manipulating-the-dom-with-a-ref)

**Done when:**
-  Clicking Edit puts the cursor in the task name input.
-  You can explain why the ref is `null` if you try to focus the input straight after `setIsEditing(true)`.

**Watch out:** The input isn't on the page yet when your click handler runs. React only adds it on the next render. Read [Flushing state updates synchronously with flushSync](https://react.dev/learn/manipulating-the-dom-with-refs#flushing-state-updates-synchronously-with-flush-sync). Solve it with a ref first, then compare that with the `autoFocus` attribute. Which would you use, and why?

#### Task 5: Replace the Edit, Save and Cancel buttons with events
**Goal:** Make editing feel natural: click the name to edit it, then save or cancel with the keyboard or by clicking away.

**Read first:** [Responding to Events](https://react.dev/learn/responding-to-events)

**Done when:**
-  Clicking a task name switches it to edit mode (`onClick`).
-  Enter saves the change and Escape cancels it (`onKeyDown`).
-  Clicking away from the input saves the change (`onBlur`).
-  The Edit, Save and Cancel buttons are gone. Keep Delete.
-  The styling shows that the name can be clicked, for example a pointer cursor and a hover effect.

**Watch out:**
- Use `onKeyDown`, not `onKeyPress`. Browsers have [deprecated the keypress event](https://developer.mozilla.org/en-US/docs/Web/API/Element/keypress_event), and it doesn't fire for Escape.
- Check that pressing Escape cancels the edit and doesn't also save it through `onBlur`.

#### Task 6: Validate the task name
**Goal:** Stop users saving task names that are empty or too long. Use what you've learned so far.

**Read first:** [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state), [Conditional Rendering](https://react.dev/learn/conditional-rendering), [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)

**Done when:**
-  The minimum and maximum lengths are named constants, for example `MIN_TASK_NAME_LENGTH = 1` and `MAX_TASK_NAME_LENGTH = 50`.
-  While the input has focus, a counter shows the current length, for example "12 / 50".
-  The input and the counter look different when the name is too short or too long.
-  While the name is invalid, Enter and clicking away don't save it, and the input stays in edit mode.
-  Escape still cancels and restores the last saved name.
-  The add-task input from Task 3 follows the same rules.

**Watch out:** Don't keep "is valid" in its own state. Work it out from the task name during render. "Choosing the State Structure" explains why redundant state causes bugs.

#### Task 7: Mark a task as complete
**Goal:** Let users mark tasks as done, and practise changing a type that the whole app uses.

**Read first:** [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state), [Conditional Rendering](https://react.dev/learn/conditional-rendering)

**Done when:**
-  `Task` in `src/types/task.ts` has a `completed: boolean` property.
-  Each task has a button that switches it between complete and not complete.
-  Completed tasks look different, for example with a strikethrough.
-  "All tasks completed!" shows above the list only when there are tasks and every one is complete. An empty list shows a different message, for example "No tasks yet".
-  `npm run build` finishes with no errors.

**Watch out:** Add the property first, then run `npm run build`. The TypeScript errors show every place you need to update, just as the C# compiler does when you change a class.

---

### Stage 3: Derived data and performance

#### Task 8: Add pagination
**Goal:** Show the task list one page at a time.

**Read first:** [State: A Component's Memory](https://react.dev/learn/state-a-components-memory), [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure), [Rendering Lists](https://react.dev/learn/rendering-lists)

**Done when:**
-  `TaskList` has `currentPage` and `pageSize` state. Start with a page size of 5 and don't let users change it yet (Task 10 does that).
-  Only the tasks for the current page are shown.
-  Previous and Next buttons move between pages, and are disabled on the first and last pages.
-  The list shows "Page X of Y".
-  Deleting the only task on the last page takes you back one page.

**Watch out:** The number of pages and the tasks on the current page can be worked out from `tasks`, `currentPage` and `pageSize`. Calculate them during render rather than storing them in state, or they'll get out of step. You may need to rework the styling to fit the page controls.

#### Task 9: Show a new task's page
**Goal:** When a task is added, go to the last page so the user can see it.

**Read first:** [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components), [useMemo](https://react.dev/reference/react/useMemo), [How to tell if a calculation is expensive](https://react.dev/reference/react/useMemo#how-to-tell-if-a-calculation-is-expensive)

**Done when:**
-  Adding a task takes you to the last page, where the new task is shown.
-  This still works when the new task starts a new page, for example adding the 6th task with a page size of 5.
-  You can explain whether `useMemo` is worth using for the last page number.

**Watch out:**
- Tasks are added in `App`, but `currentPage` is state in `TaskList`, so `App` can't change it. Move the state up to the closest parent that needs it ("lifting state up") and pass it down as props.
- Working out the last page is one division. The React docs say most calculations are fast enough without `useMemo`. Measure it with `console.time` as "How to tell if a calculation is expensive" shows, then decide.

#### Task 10: Add a page size dropdown
**Goal:** Let users choose how many tasks are shown on each page.

**Read first:** [`<select>`](https://react.dev/reference/react-dom/components/select), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect), [Adjusting some state when a prop changes](https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes)

**Done when:**
-  A dropdown offers page sizes, for example 5, 10 and 20.
-  Changing the page size updates the number of pages and the tasks shown.
-  Changing the page size goes back to page 1.
-  Any value you've memoised with `useMemo` that depends on page size has `pageSize` in its dependency array.

**Watch out:** Set the page back to 1 in the dropdown's `onChange` handler. Don't use a `useEffect` that watches `pageSize`: the list would render once with the wrong page, then render again. "You Might Not Need an Effect" explains why.

#### Task 11: Add a search bar
**Goal:** Filter the task list by name.

**Read first:** [useMemo](https://react.dev/reference/react/useMemo), [useDeferredValue](https://react.dev/reference/react/useDeferredValue)

**Done when:**
-  A search input shows only the tasks whose names contain the search text, ignoring case.
-  Pagination uses the filtered list: the page count and "Page X of Y" match the search results.
-  Changing the search text goes back to page 1.
-  The filtered list is recalculated only when the tasks or the search text change, not on every render.
-  When nothing matches, the list says so.

**Watch out:** Filter first, then paginate. Filtering a long list can be slow, which is the kind of work `useMemo` is for.

**Stretch:** Use `useDeferredValue` so that typing stays responsive with a very long list. Add 10,000 sample tasks to test it.

#### Task 12: Select tasks
**Goal:** Let users select tasks with a checkbox.

**Read first:** [Managing State](https://react.dev/learn/managing-state), [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure), [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)

**Done when:**
-  Each task has a checkbox that selects it.
-  Selected tasks are styled to show that they're selected.
-  When at least one task is selected, a count shows, for example "3 selected".
-  Selections stay when you change page or search.
-  Deleting a selected task removes it from the selection and the count.

**Watch out:** Store the selected task IDs, not copies of the task objects. Copies go out of date when a task is edited. "Choosing the State Structure" covers this under avoiding duplication.

**Stretch:** Add "Delete selected" and "Select all on this page" buttons.

> **About memoisation:** [React Compiler](https://react.dev/learn/react-compiler) can add memoisation automatically when you build, so new React code needs less manual `useMemo`. Read the page to see what it does. This project doesn't use it, so keep using `useMemo` where it's worth it.

---

### Stage 4: Effects, custom hooks and context

#### Task 13: Keep tasks after a refresh
**Goal:** Save tasks in the browser so they're still there after a page refresh.

**Read first:** [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect), [Avoiding recreating the initial state](https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state)

**Done when:**
-  Tasks are saved to `localStorage` with `useEffect` whenever they change.
-  On load, tasks are read from `localStorage` by passing a function to `useState` (lazy initial state).
-  New task IDs don't clash with saved tasks after a refresh.
-  The app still starts with the sample task when nothing has been saved.

**Watch out:**
- `localStorage` only stores strings, so use `JSON.stringify` and `JSON.parse`. Saving needs an effect because `localStorage` is outside React. Loading doesn't: do it when you set the initial state.
- `src/main.tsx` wraps the app in `<StrictMode>`. In development, StrictMode runs each effect, cleans it up, then runs it again, to show bugs from missing cleanup. If something happens twice, read [Fixing bugs found by re-running Effects in development](https://react.dev/reference/react/StrictMode#fixing-bugs-found-by-re-running-effects-in-development).

#### Task 14: Write a custom hook
**Goal:** Move the pagination logic into a hook you can reuse.

**Read first:** [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

**Done when:**
-  `src/hooks/usePagination.ts` exports a `usePagination` hook.
-  The hook takes a list and returns the items on the current page, the current page number, the page count, and functions to change the page and page size.
-  The hook is generic (`usePagination<T>`), so it works with any list, not just tasks.
-  The component that handled pagination now calls the hook, and the app works as before.

**Watch out:** Hook names must start with `use`. Call hooks only at the top level of a component or another hook, never inside conditions or loops.

#### Task 15: Share data with context
**Goal:** Pass data to nested components without passing props through every level.

**Read first:** [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)

**Done when:**
-  A selection context provides the selected task IDs and a function to select or deselect a task.
-  `TaskListItem` reads and changes its selection through the context, instead of getting props through `TaskList`.
-  The footer shows the selected count from the same context.

**Watch out:** Context is like a cascading value in Blazor. Use it for data that many components need. For data that only goes down one or two levels, props are clearer.

**Stretch:** Add a light/dark theme switch using a second context.

#### Stretch task: Load tasks from an API
**Goal:** Fetch tasks from the Express server instead of starting with a hard-coded list.

**Read first:** [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)

**Before you start:** This task needs both servers. Keep `npm run dev` running, open a second console and run `npm run serve`. Keep using the app at http://localhost:5173.

**Done when:**
-  `server.mts` has a `GET /api/tasks` endpoint that returns a JSON list of tasks.
-  The app fetches the tasks when it loads, and shows a loading message until they arrive.
-  An error message shows if the request fails.

**Watch out:**
- Your effect needs a cleanup function so that a slow, out-of-date response can't overwrite newer data. "Synchronizing with Effects" shows how in its section on fetching data. This replaces the `localStorage` loading from Task 13.
- Fetch `/api/tasks`, not `http://localhost:3000/api/tasks`. Vite passes `/api` requests on to Express. Calling port 3000 directly from the page fails with a CORS error, because the browser treats it as a different site.
- Express restarts itself when you save `server.mts`, but the browser doesn't refresh. Reload the page to fetch again.
