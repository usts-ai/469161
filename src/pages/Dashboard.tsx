import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import StatsCards from '../components/StatsCards';
import QuotesTable from '../components/QuotesTable';
import PerformanceCharts from '../components/PerformanceCharts';
import AIAssistant from '../components/AIAssistant';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{
            x: sidebarOpen ? 0 : -300,
            opacity: sidebarOpen ? 1 : 0
          }}
          className="fixed left-0 top-16 bottom-0 w-64 bg-gradient-to-b from-blue-900 to-blue-950 text-white p-6 z-40 overflow-y-auto lg:relative lg:x-0 lg:opacity-100"
        >
          <nav className="space-y-2">
            {[
              { icon: '??', label: 'Tableau de bord', active: true },
              { icon: '??', label: 'Devis en cours', active: false },
              { icon: '?', label: 'Devis valid?s', active: false },
              { icon: '??', label: 'Performances', active: false },
              { icon: '??', label: '?quipe', active: false },
              { icon: '??', label: 'Param?tres', active: false },
            ].map((item, index) => (
              <motion.button
                key={index}
                whileHover={{ x: 10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                  item.active
                    ? 'bg-blue-700 shadow-lg'
                    : 'hover:bg-blue-800/50'
                }`}
              >
                <span className="mr-3 text-xl">{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </nav>

          <div className="mt-8 p-4 bg-blue-800/30 rounded-lg">
            <h3 className="font-semibold mb-2">?? Astuce du jour</h3>
            <p className="text-sm text-blue-200">
              Utilisez les filtres avanc?s pour suivre vos devis par priorit?
            </p>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 lg:ml-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Welcome Section */}
            <div className="mb-8">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 mb-2"
              >
                Bienvenue sur votre tableau de bord
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-slate-600 text-sm md:text-base"
              >
                G?rez vos devis et suivez vos performances en temps r?el
              </motion.p>
            </div>

            {/* Stats Cards */}
            <StatsCards />

            {/* Charts Section */}
            <PerformanceCharts />

            {/* Quotes Table */}
            <QuotesTable />

            {/* AI Assistant */}
            <AIAssistant />
          </motion.div>
        </main>
      </div>

      <Footer />

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}
    </div>
  );
};

export default Dashboard;
