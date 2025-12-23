import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    produit: ['Fonctionnalités', 'Tarifs', 'Démos', 'Intégrations'],
    entreprise: ['À propos', 'Blog', 'Carrières', 'Contact'],
    ressources: ['Documentation', 'Support', 'API', 'Changelog'],
    légal: ['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'],
  };

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', color: 'hover:text-blue-400' },
    { name: 'LinkedIn', icon: 'in', color: 'hover:text-blue-600' },
    { name: 'GitHub', icon: '⚡', color: 'hover:text-gray-800' },
    { name: 'YouTube', icon: '▶', color: 'hover:text-red-600' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                  C
                </div>
                <span className="text-xl font-bold text-white">ConversationPro</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Solution conversationnelle B2C innovante pour optimiser vos interactions clients et maximiser votre retour sur investissement.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={social.name}
                    type="button"
                    aria-label={social.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.2, y: -2 }}
                    className={`w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center ${social.color} transition-colors`}
                  >
                    {social.icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4 capitalize">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <button
                      type="button"
                      className="text-gray-400 hover:text-white transition-colors inline-block hover:translate-x-1 transition-transform text-left"
                    >
                      {link}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-400 text-sm">
            © 2024 ConversationPro. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <button type="button" className="hover:text-white transition-colors">Mentions légales</button>
            <button type="button" className="hover:text-white transition-colors">Confidentialité</button>
            <button type="button" className="hover:text-white transition-colors">CGU</button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
