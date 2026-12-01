import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Portfolio ErrorBoundary caught:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#030712] text-[#F0F8FF] p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#00C8FF]/25 bg-[#071426] p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#008CFF]/15 text-[#00C8FF]">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold">
              Interface Recovery Mode
            </h1>
            <p className="mt-3 text-sm text-[#91A7C5] leading-relaxed">
              Something went wrong while rendering this view. Reload to restore
              Joshua Wellington&apos;s Digital Universe.
            </p>
            {this.state.errorMessage && (
              <p className="mt-4 rounded-lg bg-[#030712] px-3 py-2 font-mono-code text-xs text-[#91A7C5]">
                {this.state.errorMessage}
              </p>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#008CFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0074D6]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Reload Experience
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
