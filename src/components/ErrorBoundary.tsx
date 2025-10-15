"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { FaExclamationTriangle, FaRedo } from "react-icons/fa";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[var(--cream-bg)] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg border-2 border-red-200 p-6 text-center">
            {/* Error Icon */}
            <div className="mb-4">
              <FaExclamationTriangle className="w-16 h-16 text-red-500 mx-auto" />
            </div>

            {/* Error Message */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-red-800">
                Bir Hata Oluştu
              </h2>
              <p className="text-gray-600">
                Uygulamada beklenmeyen bir hata meydana geldi. Lütfen sayfayı yenileyin veya daha sonra tekrar deneyin.
              </p>
              
              {process.env.NODE_ENV === "development" && this.state.error && (
                <details className="mt-4 text-left">
                  <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                    Hata Detayları (Geliştirici Modu)
                  </summary>
                  <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-32">
                    {this.state.error.toString()}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <Button
                onClick={this.handleRetry}
                className="w-full bg-[var(--islamic-green)] hover:bg-[var(--islamic-green)]/90 text-white"
              >
                <FaRedo className="mr-2" />
                Tekrar Dene
              </Button>
              
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
                className="w-full border-[var(--islamic-gold)] text-[var(--warm-text)] hover:bg-[var(--soft-green)]"
              >
                Sayfayı Yenile
              </Button>
            </div>

            {/* Islamic Decoration */}
            <div className="mt-6 opacity-10">
              <svg viewBox="0 0 24 24" className="w-8 h-8 mx-auto">
                <path
                  d="M12 2L14 8L20 8L16 12L18 18L12 14L6 18L8 12L4 8L10 8L12 2Z"
                  fill="var(--islamic-gold)"
                />
              </svg>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Functional component wrapper for easier usage
export function ErrorBoundaryWrapper({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      {children}
    </ErrorBoundary>
  );
}
