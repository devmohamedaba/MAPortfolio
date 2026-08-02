import { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Swap this for a real logging service (Sentry, LogRocket, etc.) later.
    console.error("Uncaught error in the app:", error, info);
  }

  handleReload = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 bg-[var(--bg-page)] text-[var(--text-primary)]">
          <h1 className="text-[var(--accent)] text-4xl font-bold mb-4">
            Something went wrong
          </h1>
          <p className="text-[var(--text-secondary)] text-base mb-8 max-w-md">
            An unexpected error occurred while rendering this page. Try
            reloading — if the problem continues, feel free to reach out.
          </p>
          <button onClick={this.handleReload} className="btn-primary">
            Back to Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
