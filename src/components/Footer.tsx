import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    'La COBAC': [
      { name: 'Présentation', href: '#presentation' },
      { name: 'Organisation', href: '#organisation' },
      { name: 'Missions', href: '#missions' },
      { name: 'Gouvernance', href: '#gouvernance' },
    ],
    'Supervision': [
      { name: 'Règlements', href: '#reglements' },
      { name: 'Instructions', href: '#instructions' },
      { name: 'Microfinance', href: '#microfinance' },
      { name: 'Publications', href: '#publications' },
    ],
    'Ressources': [
      { name: 'Lexique des Banques', href: '#lexique-banques' },
      { name: 'Base de Données', href: '#base-donnees' },
      { name: 'Formulaires', href: '#formulaires' },
      { name: 'Contact', href: '#contact' },
    ],
    'Liens Utiles': [
      { name: 'BEAC', href: 'https://www.beac.int' },
      { name: 'CEMAC', href: 'https://www.cemac.int' },
      { name: 'UEMOA', href: 'https://www.uemoa.int' },
      { name: 'BCEAO', href: 'https://www.bceao.int' },
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Logo and Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">COBAC</h3>
                  <p className="text-secondary-300 text-sm">Commission Bancaire de l'Afrique Centrale</p>
                </div>
              </div>
              
              <p className="text-secondary-300 leading-relaxed mb-6">
                La COBAC assure la stabilité et la solidité du système bancaire 
                de la CEMAC en veillant au respect des règles de prudence et 
                en protégeant les intérêts des déposants.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-secondary-300">
                  <MapPin className="w-4 h-4" />
                  <span>Yaoundé, Cameroun</span>
                </div>
                <div className="flex items-center space-x-3 text-secondary-300">
                  <Phone className="w-4 h-4" />
                  <span>+237 222 20 00 00</span>
                </div>
                <div className="flex items-center space-x-3 text-secondary-300">
                  <Mail className="w-4 h-4" />
                  <span>contact@cobac.int</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4 text-white">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-secondary-800 py-8"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="text-secondary-400 text-sm">
              © 2024 COBAC. Tous droits réservés.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center text-secondary-300 hover:text-primary-400 hover:bg-secondary-700 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white hover:bg-primary-700 transition-colors duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Retour en haut"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 