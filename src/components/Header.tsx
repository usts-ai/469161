import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-lg'
          : 'bg-white'
      }`}
    >
      <div className="px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Menu */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <div className="space-y-1.5">
                <motion.span
                  animate={{ rotate: sidebarOpen ? 45 : 0, y: sidebarOpen ? 8 : 0 }}
                  className="block w-6 h-0.5 bg-blue-900"
                />
                <motion.span
                  animate={{ opacity: sidebarOpen ? 0 : 1 }}
                  className="block w-6 h-0.5 bg-blue-900"
                />
                <motion.span
                  animate={{ rotate: sidebarOpen ? -45 : 0, y: sidebarOpen ? -8 : 0 }}
                  className="block w-6 h-0.5 bg-blue-900"
                />
              </div>
            </motion.button>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-blue-900">AirTable Pro</h1>
                <p className="text-xs text-slate-500">Gestion de devis</p>
              </div>
            </motion.div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <motion.div
              whileFocus={{ scale: 1.02 }}
              className="relative w-full"
            >
              <input
                type="text"
                placeholder="Rechercher un devis, client..."
                className="w-full px-4 py-2 pl-10 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                ??
              </span>
            </motion.div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setNotificationOpen(!notificationOpen)}
              className="relative p-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <span className="text-2xl">??</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="hidden sm:block p-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <span className="text-2xl">??</span>
            </motion.button>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-sm font-bold">JD</span>
              </div>
              <span className="hidden md:block text-sm font-medium">Jean Dupont</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Notifications Dropdown */}
      {notificationOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute right-4 top-20 w-80 bg-white rounded-xl shadow-2xl p-4 border border-slate-200"
        >
          <h3 className="font-bold text-lg mb-3 text-slate-800">Notifications</h3>
          {[
            { icon: '?', text: 'Devis #2034 valid?', time: 'Il y a 5 min' },
            { icon: '?', text: 'Relance n?cessaire pour devis #2031', time: 'Il y a 1h' },
            { icon: '??', text: 'Rapport hebdomadaire disponible', time: 'Il y a 2h' },
          ].map((notif, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 5, backgroundColor: '#f1f5f9' }}
              className="p-3 rounded-lg mb-2 cursor-pointer transition-all"
            >
              <div className="flex items-start space-x-3">
                <span className="text-xl">{notif.icon}</span>
                <div className="flex-1">
                  <p className="text-sm text-slate-700">{notif.text}</p>
                  <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
