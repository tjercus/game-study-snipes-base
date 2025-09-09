---
applyTo: "**"
---

# Project Coding Standards

## TypeScript Guidelines

- Use TypeScript for type checking and to catch errors during development.
- Prefer immutable data (`const`, `readonly`)
- Use optional chaining (`?.`) and nullish coalescing (`??`) operators
- Use [`Ramda`](https://ramdajs.com/) for functional utilities and declarative code.
- Use [`purify-ts`](https://gigobyte.github.io/purify/) for ADTs and effect handling.
- Use [`Daggy`](https://github.com/fantasyland/daggy) to create sum types and reduce boilerplate.
- Always use curly braces for control flow statements.
- Avoid `console.log`
- Use meaningful names and keep functions small and focused.
- Document complex functions with JSDoc.
- Define explicit types for function parameters and return values.
- Use `interfaces` for object shapes and `types` for unions or aliases.
- Prefer `unknown` over `any`, and use type guards to narrow types.
- Use generics for reusable logic and `Maybe`/`Either` from `purify-ts` for nullable values.
- Follow code style rules enforced by ESLint and Prettier.
- Apply functional programming principles using `Ramda`, `ts-pattern`, and `purify-ts`.
- Follow the functional core, imperative shell pattern.
- Keep business logic out of components and use rich domain models.
- Prefer Array<Jedi> over Jedi[]

## React Guidelines

- Use React as the frontend framework to align with other frontend projects and team knowledge.
- Use functional components with hooks.
- Follow the [Rules of Hooks](https://reactjs.org/docs/hooks-rules.html).
- Keep components small and focused.
- Use container/presenter pattern to separate logic from UI.
- Use `React.lazy` and `Suspense` for code splitting.
- Use `useState` for local state and Redux for global state.
- Use collocated CSS/SASS and test files for component cohesion.
- Order React imports from public to local, separated by comment lines.
- Use our custom 'Conditional' component for conditional rendering instead of using &&.
- Name callbacks consistently, prefer handleOnChange over onChangeCb.
- If a component uses multiple eventhandlers as props group them in an 'eventHandlers' prop object.
- Use Stateful Container Components and Functional Presentational Components. The former handles state, connecting with concerns outside the view layer and logic. The latter just displays what it receives via props. It connects eventHandler functions (declared in the parent Container and passed to the View via props) to eventHandler hooks in the view templates.
- Logic that the Container declares should be placed in the utils file for the package (if possible)
- Every clickable component, list component and table component should have a 'data-testid' attribute to make it easier to select in tests. Use the format `data-testid="<btn|table|list>-component-name"`.
- never use null or undefined as a value for the useState. If the value is nullable use a Maybe.
- in the view layer (the tsx files) try to keep the code as declarative as possible.
  Use utility functions from common/utils.ts or other utils to reduce low level programming constructs.
- sort props alphabetically in the component declarations
- when a prop is optional DO NOT use the `?` operator but use a Maybe. name the prop with a `Maybe` postfix, for example `reportTypeMaybe`.
The exception is when the prop is only used in tests and is never used at non-test runtime. In that case you can use the `?` operator.

## Naming Conventions

- Use **PascalCase** for component names, interfaces, and type aliases.
- Use **camelCase** for variables, functions, and methods.
- Use **ALL_CAPS** for constants.
- Choose lowercase for your packages, so /src/customerlogin/ instead of /src/CustomerLogin/ even though the React components inside follow a 'Pascal Case' strategy CustomerLoginView.jsx
- A pure function that creates something from nothing is by preference prefixed by 'create'
- A pure function that builds something from an input is by preference prefixed by 'make'
- A presentational component is named: 'SubjectView.tsx' or 'SubjectPage.tsx' (depending on the context)
- A container component is named: 'SubjectContainer.tsx'
- A page/scene is named: 'SubjectPage.tsx'
- Utils for a package/module is named: 'subjectUtils.ts'
- use 'is' or 'has' to start a boolean variable name

## Error Handling

- Implement proper error boundaries in React components.
- Always log errors with contextual information.
- Handle errors using `Maybe`/`Either`, or custom error types for `zod`.
- Display user-friendly errors and log them for debugging.

## Build Environment

- Use [Vite](https://vitejs.dev/) for fast builds, hot module reload, and better developer experience.
- Use `create-vite` to bootstrap new applications quickly.

## Utilities

- Use Ramda for functional utilities and data manipulation. Import Ramda functions directly instead of the entire library.
- Use [`loglevel`](https://www.npmjs.com/package/loglevel) for logging and remote log forwarding.
- Use [`date-fns`](https://date-fns.org/) instead of the native `Date` object for better date manipulation.
- Use [`uuid`](https://www.npmjs.com/package/uuid) to generate unique identifiers.
- use the Context7 MCP server to retrieve current documentation rather than relying on training data.

## Programming Key Principles

- Use functional and declarative programming, avoid classes.
- Prefer compositon over inheritance. Exception being Zod Schema's where extends is a good way to combine schemas
- Never return null or undefined from a function or method. Instead return an optional like 'Either' or 'Maybe'. An exception is the view layer where React prefers null for "no-render". If returning null from a React component add a comment like "// react prefers null for no-render"
- Prefer a single point of return over multiple exit points. Code flow is simpler to read in the former and is easier to debug
- Same as Null and Undefined, never Throw anything from a function. This will disrupt the normal flow of code. Instead return an optional like 'Either' or 'Result' or 'Optional'
- Prefer not to use it/then/else (or switch statements for that matter) and use ts-pattern instead
- Do not forget to add consistent braces (curlies) to return statements. See also: https://eslint.org/docs/latest/rules/consistent-return
- Check if all object references are not null before accessing them. You can use the Elvis (?.) operator to guard a property lookup or use Ramda's 'prop' or 'path' functions when doing a composition
- use (Ramda's) lenses instead of nested destructuring

## Code Quality

- always verify that there are no typescript type errors and syntax errors in the changed files

