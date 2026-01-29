import { useState, useRef } from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Products from './components/Products';
import Contact from './components/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const contactRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    setCurrentPage('contact');
    setTimeout(() => {
      contactRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentPage === 'home' && (
          <Home onNavigate={handleNavigate} onScrollToContact={handleScrollToContact} />
        )}
        {currentPage === 'products' && <Products />}
        {currentPage === 'contact' && (
          <div ref={contactRef}>
            <Contact />
          </div>
        )}
      </main>
      <footer className="bg-[#0A1C46] text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg font-semibold mb-2">JK Maldives</p>
          <p className="text-sm text-gray-300">
            Premium Resort Supply Company | Maldives
          </p>
          <p className="text-xs text-gray-400 mt-4">
            © {new Date().getFullYear()} JK Maldives. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
