import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    if (this.props.logEvent) {
      this.props.logEvent('error_boundary', { 
        error: error.message, 
        stack: error.stack 
      });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-blush">
          <div className="text-center p-6 bg-white rounded-2xl shadow-card">
            <div className="text-6xl mb-4">😢</div>
            <h2 className="text-xl font-semibold text-rose-600 mb-2">
              Bir hata oluştu
            </h2>
            <p className="text-gray-600 mb-4">
              Üzgünüz, bir şeyler yanlış gitti. Lütfen sayfayı yenileyin.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}