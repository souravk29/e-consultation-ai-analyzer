
import { useEffect, useState } from 'react';
import { DashboardPage } from '@/pages/DashboardPage';
import { Header } from '@/components/layout/Header';



function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <div className="relative min-h-screen bg-gray-900 dark:bg-black text-white overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/background.mp4"
      />
      {/* Overlay for dark effect */}
      <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />
      <button
        onClick={() => setDark((d) => !d)}
        className="fixed top-4 right-4 z-30 px-4 py-2 rounded bg-white/80 dark:bg-gray-800 text-gray-900 dark:text-white shadow hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        aria-label="Toggle dark mode"
      >
        {dark ? 'Light Mode' : 'Dark Mode'}
      </button>
      <div className="relative z-20">
        <Header />
        <main>
          <DashboardPage />
        </main>
      </div>
    </div>
  );
}

export default App;