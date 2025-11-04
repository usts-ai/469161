import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: '??', label: 'LinkedIn', url: '#' },
    { icon: '??', label: 'Twitter', url: '#' },
    { icon: '??', label: 'Email', url: '#' },
    { icon: '??', label: 'Site web', url: '#' },
  ];

  const footerLinks = [
    {
      title: 'Produit',
      links: ['Fonctionnalit?s', 'Tarifs', 'Documentation', 'API']
    },
    {
      title: 'Entreprise',
      links: ['? propos', 'Blog', 'Carri?res', 'Contact']
    },
    {
      title: 'Support',
      links: ['Centre d\'aide', 'Tutoriels', 'Statut', 'FAQ']
    },
    {
      title: 'L?gal',
      links: ['Confidentialit?', 'Conditions', 'S?curit?', 'Cookies']
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">A</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">AirTable Pro</h3>
                <p className="text-xs text-blue-300">Gestion intelligente</p>
              </div>
            </motion.div>
            <p className="text-sm text-slate-400 mb-4">
              Solution compl?te pour la gestion de vos devis et le pilotage de votre bureau d ?tudes.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all text-xl"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold text-lg mb-4 text-blue-300">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                  >
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-6 md:p-8 mb-8 border border-blue-500/30"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">?? Restez inform?</h3>
              <p className="text-sm text-slate-300">
                Recevez les derni?res actualit?s et mises ? jour
              </p>
            </div>
            <div className="flex w-full md:w-auto space-x-2">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold shadow-lg whitespace-nowrap"
              >
                S abonner
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-slate-400 text-center md:text-left">
              ? 2024 AirTable Pro. Tous droits r?serv?s. Propuls? par ChatGPT & Airtable
            </p>
            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, color: '#fff' }}
                className="hover:text-white transition-colors"
              >
                Mentions l?gales
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, color: '#fff' }}
                className="hover:text-white transition-colors"
              >
                Politique de confidentialit?
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, color: '#fff' }}
                className="hover:text-white transition-colors"
              >
                CGU
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 opacity-50">
        <motion.div
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
        />
      </div>
    </footer>
  );
};

export default Footer;
