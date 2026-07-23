import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    localStorage.clear();
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-screen bg-bg flex items-center justify-center p-4">
          <div className="max-w-md text-center space-y-4">
            <div className="text-5xl">💥</div>
            <h1 className="text-xl font-bold">Ada yang error nih</h1>
            <p className="text-text-dim text-sm">
              {this.state.error?.message || 'Terjadi kesalahan yang tidak terduga.'}
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all"
              >
                🔄 Muat Ulang
              </button>
              <button
                onClick={this.handleReset}
                className="px-5 py-2.5 rounded-xl bg-bg-panel border border-border text-text-dim text-sm hover:text-text transition-all"
              >
                🗑️ Hapus Data & Reload
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
