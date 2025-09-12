import React, { Suspense, lazy } from "react";
import ErrorBoundary from "./ErrorBoundary";

const NisanAlbum = lazy(() => import("./NisanAlbum"));

export default function App() {
  const logEvent = (eventName, params = {}) => {
    if (import.meta.env.PROD) {
      try {
        const analyticsData = {
          event: eventName,
          params: { 
            ...params, 
            timestamp: new Date().toISOString(),
          }
        };
        console.log('Analytics Event:', analyticsData);
      } catch (e) {}
    }
  };

  return (
    <ErrorBoundary logEvent={logEvent}>
      <div className="min-h-screen bg-gradient-to-b from-[#f8f5f1] to-[#fdfdfd] flex flex-col">
        {/* Fotoğraf Yükleme & Albüm */}
        <main className="w-full max-w-5xl mx-auto px-4 flex-1">
          <Suspense fallback={
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600"></div>
            </div>
          }>
            <NisanAlbum />
          </Suspense>
        </main>

        {/* Footer */}
        <footer className="py-6 text-center text-gray-500 text-sm">
          © 2025 Anıl & Pelin Nişan Albümü
        </footer>
      </div>
    </ErrorBoundary>
  );
}