# AI Development Rules

This document outlines the tech stack and provides rules for developing this application. Following these guidelines ensures consistency, maintainability, and adherence to the project's architectural principles.

## Tech Stack

This is a modern web application built with the following technologies:

-   **Framework**: React with Vite for a fast development experience.
-   **Language**: TypeScript for type safety and improved developer experience.
-   **Styling**: Tailwind CSS for a utility-first styling approach.
-   **Component Library**: `shadcn/ui` provides a set of reusable, accessible, and composable components.
-   **Routing**: `react-router-dom` for client-side routing and navigation.
-   **Icons**: `lucide-react` for a comprehensive and consistent set of icons.
-   **Data Fetching**: `@tanstack/react-query` for managing server state, caching, and data synchronization.
-   **Forms**: `react-hook-form` for performant form state management and `zod` for schema-based validation.
-   **Notifications**: `sonner` for clean and simple toast notifications.
-   **Interactivity**: `react-rnd` for draggable and resizable UI elements.

## Library Usage Rules

To maintain a clean and predictable codebase, please adhere to the following rules:

1.  **UI Components**:
    -   **Primary Source**: Always use components from the `shadcn/ui` library (`@/components/ui/*`) whenever possible.
    -   **Custom Components**: When a `shadcn/ui` component is not available, create new, single-purpose components in the `src/components/` directory. Style them with Tailwind CSS to match the existing design system.

2.  **Styling**:
    -   **Utility Classes**: All styling MUST be done using Tailwind CSS utility classes.
    -   **Conditional Classes**: Use the `cn` utility function from `@/lib/utils` to conditionally apply classes.
    -   **No Custom CSS**: Avoid writing custom CSS files. Global styles are only permitted in `src/index.css` for defining base styles and CSS variables.

3.  **Routing**:
    -   **File-based Routing**: All top-level routes are defined in `src/App.tsx`.
    -   **Page Components**: Each route should correspond to a component in the `src/pages/` directory.

4.  **Icons**:
    -   Use icons exclusively from the `lucide-react` package. Do not introduce other icon libraries.

5.  **State Management**:
    -   **Server State**: Use `@tanstack/react-query` for all asynchronous operations related to data fetching, caching, and mutation.
    -   **UI State**: For component-level or client-side state, use standard React hooks (`useState`, `useReducer`, `useContext`). Avoid introducing complex global state management libraries like Redux or Zustand unless absolutely necessary.

6.  **Forms**:
    -   All forms must be built using `react-hook-form`.
    -   Validation schemas must be defined using `zod`.

7.  **Notifications**:
    -   Use `sonner` for all user-facing toast notifications. Import it from `sonner`.

8.  **File Structure**:
    -   **Pages**: `src/pages/`
    -   **Reusable Components**: `src/components/` (with `shadcn/ui` components in `src/components/ui/`)
    -   **Custom Hooks**: `src/hooks/`
    -   **Utility Functions**: `src/lib/`