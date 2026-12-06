import React from 'react';
import { RefreshCw, Home } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('UI ErrorBoundary caught:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1.25rem',
            textAlign: 'center',
          }}
        >
          <div className="card" style={{ maxWidth: '480px', padding: '2.25rem 1.5rem' }}>
            <h2 style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>
              Unable to Display This View
            </h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
              A display error occurred. Reloading the page or returning home resolves most temporary browser issues.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => window.location.reload()}
              >
                <RefreshCw size={16} />
                <span>Reload Page</span>
              </button>
              <a href="/" className="btn btn-outline-primary">
                <Home size={16} />
                <span>Go Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
