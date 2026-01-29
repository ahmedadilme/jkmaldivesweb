import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          >
            
              <img src="/jkmaldives.png" className="w-12" />
            <div>
              <h1 className="text-2xl font-bold text-[#0A1C46]">JK Maldives</h1>
              <p className="text-xs text-gray-600">Resort Supply Partner</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-semibold text-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'text-[#F04323] border-b-4 border-[#F04323] pb-1'
                    : 'text-[#0A1C46] hover:text-[#F04323]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#0A1C46] hover:text-[#F04323] transition-colors"
          >
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-gray-100">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left py-3 px-4 rounded-lg font-semibold text-lg transition-all ${
                  currentPage === item.id
                    ? 'bg-[#F04323] text-white'
                    : 'bg-gray-50 text-[#0A1C46] hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
