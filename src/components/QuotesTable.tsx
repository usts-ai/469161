import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Quote {
  id: string;
  client: string;
  montant: string;
  statut: 'valid?' | 'en-cours' | 'en-attente' | 'refus?';
  date: string;
  priorite: 'haute' | 'moyenne' | 'basse';
  metreuse: string;
}

const quotesData: Quote[] = [
  { id: 'DEV-2034', client: 'Entreprise Dupont', montant: '45 000 ?', statut: 'valid?', date: '15/03/2024', priorite: 'haute', metreuse: 'Sophie M.' },
  { id: 'DEV-2033', client: 'Soci?t? Bertrand', montant: '32 000 ?', statut: 'en-cours', date: '14/03/2024', priorite: 'moyenne', metreuse: 'Marc D.' },
  { id: 'DEV-2032', client: 'Construction Martin', montant: '78 000 ?', statut: 'en-attente', date: '13/03/2024', priorite: 'haute', metreuse: 'Julie B.' },
  { id: 'DEV-2031', client: 'B?timent Leroy', montant: '28 000 ?', statut: 'en-cours', date: '12/03/2024', priorite: 'basse', metreuse: 'Thomas P.' },
  { id: 'DEV-2030', client: 'Groupe Rousseau', montant: '95 000 ?', statut: 'valid?', date: '11/03/2024', priorite: 'haute', metreuse: 'Sophie M.' },
  { id: 'DEV-2029', client: 'SAS Bernard', montant: '21 000 ?', statut: 'refus?', date: '10/03/2024', priorite: 'basse', metreuse: 'Marc D.' },
];

const QuotesTable: React.FC = () => {
  const [filter, setFilter] = useState<string>('tous');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'valid?': return 'bg-green-100 text-green-700';
      case 'en-cours': return 'bg-blue-100 text-blue-700';
      case 'en-attente': return 'bg-orange-100 text-orange-700';
      case 'refus?': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getPriorityIcon = (priorite: string) => {
    switch (priorite) {
      case 'haute': return '??';
      case 'moyenne': return '??';
      case 'basse': return '??';
      default: return '?';
    }
  };

  const filteredQuotes = filter === 'tous'
    ? quotesData
    : quotesData.filter(q => q.statut === filter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="mb-8"
    >
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800">
              ?? Devis r?cents
            </h3>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {['tous', 'valid?', 'en-cours', 'en-attente'].map((f) => (
                <motion.button
                  key={f}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === f
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Table - Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Client</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Montant</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Priorit?</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">M?treur</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredQuotes.map((quote, index) => (
                  <motion.tr
                    key={quote.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ backgroundColor: '#F8FAFC' }}
                    className="border-b border-slate-100 cursor-pointer"
                    onClick={() => setSelectedQuote(quote)}
                  >
                    <td className="px-6 py-4 font-mono text-sm font-medium text-blue-600">{quote.id}</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">{quote.client}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{quote.montant}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(quote.statut)}`}>
                        {quote.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{quote.date}</td>
                    <td className="px-6 py-4 text-xl">{getPriorityIcon(quote.priorite)}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{quote.metreuse}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-xl"
                        >
                          ???
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-xl"
                        >
                          ??
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Cards - Mobile */}
        <div className="md:hidden p-4 space-y-4">
          <AnimatePresence>
            {filteredQuotes.map((quote, index) => (
              <motion.div
                key={quote.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedQuote(quote)}
                className="bg-slate-50 rounded-xl p-4 border border-slate-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-mono text-sm font-bold text-blue-600">{quote.id}</p>
                    <p className="text-lg font-bold text-slate-900 mt-1">{quote.client}</p>
                  </div>
                  <span className="text-2xl">{getPriorityIcon(quote.priorite)}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Montant:</span>
                    <span className="font-bold text-slate-900">{quote.montant}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Statut:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(quote.statut)}`}>
                      {quote.statut}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Date:</span>
                    <span className="text-sm text-slate-900">{quote.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">M?treur:</span>
                    <span className="text-sm text-slate-900">{quote.metreuse}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Detail */}
      <AnimatePresence>
        {selectedQuote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedQuote(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-2xl"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{selectedQuote.client}</h3>
                  <p className="text-sm text-slate-600 mt-1">R?f?rence: {selectedQuote.id}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedQuote(null)}
                  className="text-2xl"
                >
                  ?
                </motion.button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                  <span className="text-slate-600">Montant total</span>
                  <span className="text-2xl font-bold text-blue-600">{selectedQuote.montant}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-600 mb-1">Statut</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedQuote.statut)}`}>
                      {selectedQuote.statut}
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-600 mb-1">Priorit?</p>
                    <p className="text-2xl">{getPriorityIcon(selectedQuote.priorite)}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-600 mb-1">Date de cr?ation</p>
                  <p className="font-medium text-slate-900">{selectedQuote.date}</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-600 mb-1">M?treur assign?</p>
                  <p className="font-medium text-slate-900">{selectedQuote.metreuse}</p>
                </div>
              </div>

              <div className="mt-6 flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold shadow-lg"
                >
                  Modifier
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold"
                >
                  Historique
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default QuotesTable;
