import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-foxlane-cream px-6 text-center">
          <h1 className="font-serif text-3xl text-foxlane-charcoal">Something went wrong</h1>
          <p className="mt-4 max-w-lg text-foxlane-gray">{this.state.error.message}</p>
          <button
            type="button"
            className="mt-8 rounded-sm bg-foxlane-orange px-8 py-3 font-sans text-xs font-semibold uppercase tracking-widest text-white"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
