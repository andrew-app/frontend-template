# Project Overview
This project is a frontend template for a purely client-side rendered application built with React, TypeScript, Vite, and Tailwind CSS. It includes routing with Tanstack Router, asynchronous state mananagement with Tanstack/React Query, and testing with Vitest and React Testing Library. Shadcn UI components are used for scaffolding reusable UI components.

## Folder Structure
- `src/`: Contains the source code of the application.
- `src/__tests__/`: Contains test files for the application.
- `src/components/`: Contains reusable React components.
- `src/components/ui/`: Contains UI components built with Shadcn UI.
- `src/lib/`: Contains utility functions and constants.
- `src/routes/`: Contains route definitions.
- `src/assets/`: Contains static assets like images and fonts.
- `src/feature/`: Contains feature modules that have feature specific components, hooks, utility functions etc.
## Coding Standards
- Use descriptive variable names with auxiliary verbs (e.g., isLoading, hasError).
- Prefer functional components and React hooks.
- Keep components small and focused so they are easier to test and maintain.
- Don't nest component definitions inside other components.
- Define components using arrow functions.
- Avoid default exports; use named exports instead.
- Don't use `any` type; prefer specific types or generics.
- Use context API only for state that does not change often, use zustand for application/client state that changes frequently.
- DO NOT change code implementation for shadcn UI components, instead wrap them in custom components if you need to change their behaviour or styles.

## Testing Guidelines
- Most important rule is to test user behaviour not implementation details.
- Follow the trophy testing approach writing more integration tests and less unit tests.
- Don't chase code coverage, write meaningful tests that add value.
- Prefer to unit test presentational components and utility functions.
- Shadcn UI components are already tested, so no need to test them again.
- Use the query hierarchy from react testing library: `getByRole` -> `getByLabelText` -> `getByPlaceholderText` -> `getByText` -> `getByDisplayValue` -> `getByAltText` -> `getByTitle` -> `getByTestId`.