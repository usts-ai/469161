import React from 'react';
import { motion } from 'framer-motion';

const statsData = [
  {
    icon: '??',
    label: 'Devis en cours',
    value: '24',
    change: '+12%',
    positive: true,
    gradient: 'from-blue-500 to-blue-600',
    bgGradient: 'from-blue-50 to-blue-100'
  },
  {
    icon: '?',
    label: 'Devis valid?s',
    value: '156',
    change: '+8%',
    positive: true,
    gradient: 'from-green-500 to-green-600',
    bgGradient: 'from-green-50 to-green-100'
  },
  {
    icon: '?',
    label: 'En attente',
    value: '8',
    change: '-3%',
    positive: false,
    gradient: 'from-orange-500 to-orange-600',
    bgGradient: 'from-orange-50 to-orange-100'
  },
  {
    icon: '??',
    label: 'Montant total',
    value: '1.2M?',
    change: '+15%',
    positive: true,
    gradient: 'from-purple-500 to-purple-600',
    bgGradient: 'from-purple-50 to-purple-100'
  },
];

const StatsCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
      {statsData.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ 
            y: -8, 
            scale: 1.02,
            transition: { duration: 0.2 }
          }}
          className={`relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer`}
        >
          {/* Animated background effect */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full`}
          />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-2xl shadow-lg`}
              >
                {stat.icon}
              </motion.div>
              <motion.span
                whileHover={{ scale: 1.1 }}
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  stat.positive
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {stat.change}
              </motion.span>
            </div>

            <h3 className="text-sm font-medium text-slate-600 mb-1">
              {stat.label}
            </h3>
            <motion.p
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
              className="text-3xl md:text-4xl font-bold text-slate-900"
            >
              {stat.value}
            </motion.p>
          </div>

          {/* Shimmer effect */}
          <motion.div
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 5,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            style={{ width: '50%' }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
