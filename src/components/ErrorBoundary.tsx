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
        console.error("ErrorBoundary caught an error:", error, info.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-6">
                        <span className="text-2xl">⚠️</span>
                    </div>
                    <h1 className="font-bold text-2xl mb-3">Something went wrong</h1>
                    <p className="text-muted-foreground mb-6 max-w-md">
                        We encountered an unexpected error. Please refresh the page or contact us if the issue persists.
                    </p>
                    <a
                        href="/"
                        className="px-6 py-3 bg-teal text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                    >
                        Return to Home
                    </a>
                </div>
            );
        }

        return this.props.children;
    }
}
