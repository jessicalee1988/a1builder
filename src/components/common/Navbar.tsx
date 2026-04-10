import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Book, Mic, Brain, Volume2, VolumeX, Menu, X } from 'lucide-react';
import { useSound } from '@/src/hooks/useSound';
import { Button } from './Button';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const location = useLocation();
  const { isMuted, toggleMute } = useSound();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/', icon: Home, label: 'Trang chủ' },
    { path: '/vocabulary', icon: Book, label: 'Từ vựng' },
    { path: '/pronunciation', icon: Mic, label: 'Phát âm' },
    { path: '/grammar', icon: Brain, label: 'Ngữ pháp' },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <div className="w-10 h-10 bg-deep-blue rounded-xl flex items-center justify-center text-white font-black text-xl group-hover:rotate-12 transition-transform">
            A1
          </div>
          <span className="font-black text-deep-blue text-xl hidden xs:block">
            English Builder
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-xl font-bold transition-colors flex items-center gap-2 ${
                    isActive ? 'bg-deep-blue text-white shadow-md shadow-blue-100' : 'text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMute}
              className="w-10 h-10 p-0 rounded-xl"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 p-0 rounded-xl text-blue-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white border-t border-blue-50 mt-3 -mx-4 px-4 py-4"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={`px-4 py-4 rounded-2xl font-black transition-colors flex items-center gap-4 text-lg ${
                      isActive ? 'bg-deep-blue text-white shadow-lg shadow-blue-100' : 'text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    <Icon size={24} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
