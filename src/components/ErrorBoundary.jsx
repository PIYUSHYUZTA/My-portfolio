import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ error, errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center p-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-light mb-4">
                        System Malfunction
                    </h2>
                    <p className="text-slate mb-8 max-w-md">
                        The reactor core destabilized. We've compiled a crash report.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-8 py-4 bg-teal text-navy-900 font-bold rounded-lg hover:bg-teal/90 transition-all shadow-[0_0_20px_rgba(100,255,218,0.2)]"
                    >
                        Reboot System
                    </button>
                    {/* Hidden debug info for developers */}
                    <details className="mt-8 text-left text-xs text-slate-dark max-w-2xl overflow-hidden opacity-50 hover:opacity-100 transition-opacity">
                        <summary className="cursor-pointer mb-2 font-mono">Debug Log</summary>
                        <pre className="whitespace-pre-wrap bg-navy-800 p-4 rounded border border-navy-700 font-mono text-teal">
                            {this.state.error && this.state.error.toString()}
                            <br />
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </details>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
