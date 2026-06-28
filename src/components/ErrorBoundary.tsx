import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  recoveryKey: number;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null, recoveryKey: 0 };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, recoveryKey: 0 };
  }

  handleReload = () => {
    this.setState((prev) => ({ hasError: false, error: null, recoveryKey: prev.recoveryKey + 1 }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-sm">
            <h1 className="text-xl font-bold text-text mb-2">Something went wrong</h1>
            <p className="text-sm text-text2 mb-4">
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent2 transition-colors"
            >
              Try again
            </button>
          </div>
        </div>
      );
    }
    return <div key={this.state.recoveryKey}>{this.props.children}</div>;
  }
}
