mode: 'agent'
tools: ['codebase']
description: 'Clean up a TypeScript file'

---

# Code Cleanup Guidelines

## MCP modules to use

- Use the purify Docs MCP server [https://gitmcp.io/gigobyte/purify] to retrieve current documentation rather than relying on training data.
- use typescript-and-react-refactorings MCP server [https://gitmcp.io/tjercus/typescript-and-react-refactorings.git] to get examples of common refactoring patterns and best practices.

## Coding guidelines

Follow the guidelines from .github/copilot-instructions.md

## Special attention

- Aim for functional and declarative code
- Use 'zoom level programming' where a main algorithm is a simple composed list 
  of functions where each function is itself a composition of functions and so on

## Common problems to fix

- Sort imports 'far to near' (from external libraries to local files)
- Replace returning null or undefined with Maybe
- Replace if/then/else with ts-pattern
- Move logic programming and other functions from the view layer to a 
  separate util file in the same feature directory. View components should
  be as 'dumb' as possible, only responsible for rendering and not for logic
- Replace && with the Conditional component to handle conditional rendering
- Sort React props alphabetically, leave a spread operator where it is
- In the view layer, use the `data-testid` attribute instead of `data-test-id`
- Add a `data-testid` for clickable components, list components, and table components
- Name `data-testid` in the format `data-testid="<btn|table|list>-component-name"`
- Go through this code and identify any custom utility functions or logic that 
  could be replaced with built-in Ramda functions. Refactor the code to use 
  Ramda equivalents wherever possible to improve readability and maintain 
  functional purity. Do not use `R.<fn>` but import the specific Ramda functions individually.

## Aftercare
- Run 'npm run build' that will also run the TS compiler to check for type errors.
- Run 'npm run lint' to check for linting errors.
- Run 'npm run test' to ensure all tests pass.
- Ensure that the code is well-documented, with comments explaining complex 
  logic or important decisions.
- If applicable, update the README.md file in the module with any relevant 
  changes or new features