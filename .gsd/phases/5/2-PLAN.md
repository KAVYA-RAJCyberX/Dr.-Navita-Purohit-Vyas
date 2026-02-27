---
phase: 5
plan: 2
wave: 1
depends_on: []
files_modified:
  - src/components/ErrorBoundary.tsx
  - src/main.tsx
autonomous: true

must_haves:
  truths:
    - "src/components/ErrorBoundary.tsx exists as a class component with componentDidCatch"
    - "An unhandled render error shows a friendly fallback UI instead of a blank screen"
    - "main.tsx wraps <App /> with <ErrorBoundary>"
  artifacts:
    - "src/components/ErrorBoundary.tsx"
---

# Plan 5.2: Error Boundary

<objective>
Add a React error boundary so that unhandled render errors display a helpful
fallback page rather than a blank white screen.

Purpose: Error boundaries are a React requirement for production apps. Without one,
any component crash makes the entire site disappear.

Output: ErrorBoundary class component + it wraps App in main.tsx.
</objective>

<context>
Load for context:
- src/main.tsx
</context>

<tasks>

<task type="auto">
  <name>Create ErrorBoundary component and wrap App</name>
  <files>src/components/ErrorBoundary.tsx, src/main.tsx</files>
  <action>
    Create src/components/ErrorBoundary.tsx as a React class component
    (error boundaries must be class components — React hook equivalents don't
    support componentDidCatch):

    ```tsx
    import { Component, ErrorInfo, ReactNode } from "react";

    interface Props {
      children: ReactNode;
    }

    interface State {
      hasError: boolean;
      error: Error | null;
    }

    export class ErrorBoundary extends Component<Props, State> {
      constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
      }

      static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
      }

      componentDidCatch(error: Error, info: ErrorInfo) {
        console.error("ErrorBoundary caught:", error, info.componentStack);
      }

      render() {
        if (this.state.hasError) {
          return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-teal-light flex items-center justify-center mb-6">
                <span className="text-2xl">⚠️</span>
              </div>
              <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
              <p className="text-muted-foreground mb-6 max-w-md">
                We encountered an unexpected error. Please refresh the page or contact us if the issue persists.
              </p>
              <a
                href="/"
                className="px-6 py-3 bg-teal text-primary-foreground rounded-xl font-medium hover:bg-teal-dark transition-colors"
              >
                Return to Home
              </a>
            </div>
          );
        }
        return this.props.children;
      }
    }
    ```

    In src/main.tsx, wrap <App /> with <ErrorBoundary>:
    ```tsx
    import { ErrorBoundary } from "./components/ErrorBoundary";
    // ...
    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>
    );
    ```

    AVOID: Do not use a functional component for ErrorBoundary — componentDidCatch
    is only available in class components. This is not a design choice, it's a React constraint.
  </action>
  <verify>
    Temporarily add `throw new Error("test")` to the top of Index.tsx render.
    Run npm run dev. Home page should show the friendly error UI instead of blank screen.
    Remove the throw after verifying. npm run dev again → home page loads normally.
  </verify>
  <done>Unhandled render errors show the fallback UI with "Return to Home" link instead of blank screen.</done>
</task>

</tasks>

<verification>
- [ ] ErrorBoundary.tsx exists as a class component
- [ ] main.tsx imports and uses ErrorBoundary wrapping App
- [ ] Simulated render error shows fallback, not blank screen
</verification>

<success_criteria>
- [ ] Component compiles without TypeScript errors
- [ ] Error boundary catches render errors and shows fallback
</success_criteria>
