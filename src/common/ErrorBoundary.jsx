import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("❌ Uncaught error captured by ErrorBoundary:", error, info);
    this.setState({ errorInfo: info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen p-4 bg-gray-50">
          <div className="w-full max-w-2xl p-6 bg-white rounded-lg shadow-lg">
            <h2 className="mb-4 text-2xl font-bold text-red-600">Something went wrong</h2>
            <p className="mb-4 text-gray-600">
              An unexpected error occurred. Please check the details below:
            </p>
            
            {/* Error Details */}
            <div className="p-4 mb-4 border border-red-200 rounded bg-red-50">
              <h3 className="mb-2 font-semibold text-red-800">Error:</h3>
              <pre className="overflow-auto text-sm text-red-700 whitespace-pre-wrap max-h-40">
                {this.state.error && this.state.error.toString()}
              </pre>
            </div>

            {/* Stack Trace */}
            {this.state.error && this.state.error.stack && (
              <details className="mb-4">
                <summary className="font-semibold text-gray-700 cursor-pointer hover:text-gray-900">
                  Stack Trace (click to expand)
                </summary>
                <pre className="p-3 mt-2 overflow-auto text-xs text-gray-800 whitespace-pre-wrap bg-gray-100 rounded max-h-60">
                  {this.state.error.stack}
                </pre>
              </details>
            )}

            {/* Component Stack */}
            {this.state.errorInfo && this.state.errorInfo.componentStack && (
              <details className="mb-4">
                <summary className="font-semibold text-gray-700 cursor-pointer hover:text-gray-900">
                  Component Stack (click to expand)
                </summary>
                <pre className="p-3 mt-2 overflow-auto text-xs text-gray-800 whitespace-pre-wrap bg-gray-100 rounded max-h-60">
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}

            <button
              className="w-full px-4 py-2 text-white transition bg-green-600 rounded hover:bg-green-700"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;