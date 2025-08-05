import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Building2, Shield, FileText, BarChart3, Users, Globe, Phone, Mail, Clock, Bell, Search, User, Settings, BookOpen, Download, Eye, ArrowRight, Facebook, Twitter, Linkedin, Instagram, Youtube, Zap } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [expandedMenuItems, setExpandedMenuItems] = useState<number[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Recherche:', searchQuery);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const toggleMenuItem = (index: number) => {
    setExpandedMenuItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const languages = [
    { code: 'FR', name: 'Français', flag: '🇫🇷' },
    { code: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'PT', name: 'Português', flag: '🇵🇹' }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-4 h-4" />, href: '#', label: 'Facebook' },
    { icon: <Twitter className="w-4 h-4" />, href: '#', label: 'Twitter' },
    { icon: <Linkedin className="w-4 h-4" />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
    { icon: <Youtube className="w-4 h-4" />, href: '#', label: 'YouTube' }
  ];

  const menuItems = [
    {
      title: 'La COBAC',
      icon: <Building2 className="w-4 h-4" />,
      submenu: [
        { title: 'Présentation', href: '#presentation', icon: <Eye className="w-4 h-4" /> },
        { title: 'Organisation', href: '#organisation', icon: <Users className="w-4 h-4" /> },
        { title: 'Missions', href: '#missions', icon: <Shield className="w-4 h-4" /> },
        { title: 'Gouvernance', href: '#gouvernance', icon: <Settings className="w-4 h-4" /> },
        { title: 'Histoire', href: '#histoire', icon: <BookOpen className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Supervision',
      icon: <Shield className="w-4 h-4" />,
      submenu: [
        { title: 'Règlements', href: '#reglements', icon: <FileText className="w-4 h-4" /> },
        { title: 'Instructions', href: '#instructions', icon: <Download className="w-4 h-4" /> },
        { title: 'Microfinance', href: '#microfinance', icon: <Users className="w-4 h-4" /> },
        { title: 'Publications', href: '#publications', icon: <BookOpen className="w-4 h-4" /> },
        { title: 'Contrôles', href: '#controles', icon: <Shield className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Règlementation',
      icon: <FileText className="w-4 h-4" />,
      submenu: [
        { title: 'Règlements COBAC', href: '#reglements-cobac', icon: <FileText className="w-4 h-4" /> },
        { title: 'Instructions COBAC', href: '#instructions-cobac', icon: <Download className="w-4 h-4" /> },
        { title: 'Circulaires', href: '#circulaires', icon: <FileText className="w-4 h-4" /> },
        { title: 'Formulaires', href: '#formulaires', icon: <Download className="w-4 h-4" /> },
        { title: 'Textes de référence', href: '#textes-reference', icon: <BookOpen className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Statistiques',
      icon: <BarChart3 className="w-4 h-4" />,
      submenu: [
        { title: 'Banques CEMAC', href: '#banques-cemac', icon: <Building2 className="w-4 h-4" /> },
        { title: 'Établissements Financiers', href: '#etablissements-financiers', icon: <Users className="w-4 h-4" /> },
        { title: 'Indicateurs', href: '#indicateurs', icon: <BarChart3 className="w-4 h-4" /> },
        { title: 'Rapports', href: '#rapports', icon: <FileText className="w-4 h-4" /> },
        { title: 'Données ouvertes', href: '#donnees-ouvertes', icon: <Download className="w-4 h-4" /> },
      ]
    },
    {
      title: 'Ressources',
      icon: <Users className="w-4 h-4" />,
      submenu: [
        { title: 'Lexique des Banques', href: '#lexique-banques', icon: <BookOpen className="w-4 h-4" /> },
        { title: 'Lexique Établissements', href: '#lexique-etablissements', icon: <BookOpen className="w-4 h-4" /> },
        { title: 'Base de Données', href: '#base-donnees', icon: <Download className="w-4 h-4" /> },
        { title: 'Contact', href: '#contact', icon: <Mail className="w-4 h-4" /> },
        { title: 'FAQ', href: '#faq', icon: <Users className="w-4 h-4" /> },
      ]
    },
  ];

  return (
    <>
      {/* Top Info Bar - Compact */}
      <div className="bg-primary-900 text-white py-1.5">
        <div className="container-custom">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 lg:space-x-4">
              <div className="flex items-center space-x-1 lg:space-x-1.5 hover:text-primary-200 transition-colors cursor-pointer">
                <Phone className="w-3 h-3" />
                <span className="hidden sm:inline">+237 222 21 24 32</span>
                <span className="sm:hidden">+237 222 21 24 32</span>
              </div>
              <div className="hidden md:flex items-center space-x-1.5 hover:text-primary-200 transition-colors cursor-pointer">
                <Mail className="w-3 h-3" />
                <span>contact@cobac.org</span>
              </div>
              <div className="flex items-center space-x-1 lg:space-x-1.5">
                <Clock className="w-3 h-3" />
                <span className="hidden sm:inline">Lun-Ven: 8h-17h</span>
                <span className="sm:hidden">8h-17h</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 lg:space-x-3">
              {/* Social Media Links - Hidden on mobile */}
              <div className="hidden md:flex items-center space-x-2">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="hover:text-primary-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>

              {/* Language Selector */}
              <div className="relative">
                <button 
                  className="flex items-center space-x-1 hover:text-primary-200 transition-colors text-xs"
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                >
                  <Globe className="w-3 h-3" />
                  <span className="hidden sm:inline">FR</span>
                  <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isLanguageOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -5, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -5, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-xl border border-secondary-100 min-w-[120px] z-50"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors first:rounded-t-lg last:rounded-b-lg text-xs"
                          onClick={() => setIsLanguageOpen(false)}
                        >
                          <span className="text-sm">{lang.flag}</span>
                          <span>{lang.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Search Button */}
              <button 
                className="flex items-center space-x-1 hover:text-primary-200 transition-colors"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Flash Info Bar */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2">
        <div className="container-custom">
          <div className="flex items-center justify-center space-x-2 text-sm font-medium">
            <Zap className="w-4 h-4 animate-pulse" />
            <span className="hidden sm:inline">FLASH INFO :</span>
            <span className="animate-marquee whitespace-nowrap">
              Nouveau règlement COBAC sur la supervision bancaire - Publication des nouvelles instructions de microfinance - Mise à jour des indicateurs statistiques CEMAC
            </span>
          </div>
        </div>
      </div>

      {/* Compact Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white border-b border-secondary-200 shadow-sm"
            ref={searchRef}
          >
            <div className="container-custom py-3">
              <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
                  <input
                    type="text"
                    placeholder="Rechercher sur le site COBAC..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-20 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-200 text-sm"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-primary-600 text-white px-3 py-1 rounded text-xs hover:bg-primary-700 transition-colors duration-200"
                  >
                    Rechercher
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header - Improved */}
      <motion.header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg' 
            : 'bg-white'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo - Real COBAC Logo */}
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <img 
                src="/logo_cobac.png" 
                alt="COBAC - Commission Bancaire de l'Afrique Centrale"
                className="h-10 lg:h-16 w-auto object-contain transition-all duration-200"
              />
            </motion.div>

            {/* Desktop Navigation - Improved */}
            <nav className="hidden lg:flex items-center space-x-0.5">
              {menuItems.map((item, index) => (
                <div key={index} className="relative group">
                  <button className="header-nav-item">
                    {item.icon}
                    <span className="text-sm">{item.title}</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </button>
                  
                  {/* Enhanced Dropdown Menu */}
                  <div className="header-dropdown w-72 group-hover:opacity-100 group-hover:visible group-hover:scale-100">
                    <div className="p-3">
                      <div className="grid grid-cols-1 gap-0.5">
                        {item.submenu.map((subItem, subIndex) => (
                          <motion.a
                            key={subIndex}
                            href={subItem.href}
                            className="flex items-center space-x-3 px-3 py-2.5 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 group/item text-sm"
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.15 }}
                          >
                            <div className="text-primary-500 group-hover/item:text-primary-600 transition-colors">
                              {subItem.icon}
                            </div>
                            <span className="flex-1">{subItem.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" />
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </nav>

            {/* CTA Buttons - Compact */}
            <div className="hidden lg:flex items-center space-x-2">
              <motion.button
                className="btn-primary flex items-center space-x-1.5 text-sm py-2 px-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact</span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-secondary-600 hover:text-primary-600 transition-colors duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Enhanced Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end lg:hidden"
                aria-label="Menu principal mobile"
              >
                <div className="w-full sm:w-96 max-w-full h-full bg-white shadow-2xl flex flex-col overflow-hidden">
                  {/* Header du menu mobile */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white sticky top-0 z-10">
                    <img src="/logo_cobac.png" alt="COBAC" className="h-8 w-auto" />
                    <button 
                      onClick={() => setIsMenuOpen(false)} 
                      aria-label="Fermer le menu"
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-secondary-600" />
                    </button>
                  </div>

                  {/* Barre de recherche mobile */}
                  <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                    <form onSubmit={handleSearch} className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
                      <input
                        type="text"
                        placeholder="Rechercher..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm bg-white"
                        autoFocus
                      />
                    </form>
                  </div>

                  {/* Navigation mobile avec sous-menus */}
                  <div className="flex-1 overflow-y-auto px-4 py-2">
                    {menuItems.map((item, index) => (
                      <div key={index} className="mb-1">
                        <button 
                          className="flex items-center justify-between w-full text-left py-3 px-3 rounded-lg hover:bg-primary-50 text-secondary-700 font-medium text-base focus:outline-none focus:ring-2 focus:ring-primary-200 transition-all"
                          onClick={() => toggleMenuItem(index)}
                        >
                          <div className="flex items-center">
                            {item.icon}
                            <span className="ml-3">{item.title}</span>
                          </div>
                          <ChevronDown 
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expandedMenuItems.includes(index) ? 'rotate-180' : ''
                            }`} 
                          />
                        </button>
                        
                        {/* Sous-menu dépliable */}
                        <AnimatePresence>
                          {expandedMenuItems.includes(index) && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-6 space-y-1"
                            >
                              {item.submenu.map((subItem, subIndex) => (
                                <motion.a
                                  key={subIndex}
                                  href={subItem.href}
                                  className="flex items-center py-2 px-3 text-sm text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200"
                                  onClick={() => setIsMenuOpen(false)}
                                  whileHover={{ x: 3 }}
                                  transition={{ duration: 0.15 }}
                                >
                                  <div className="text-primary-500 mr-3">
                                    {subItem.icon}
                                  </div>
                                  <span>{subItem.title}</span>
                                </motion.a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>

                  {/* Boutons d'action */}
                  <div className="px-4 py-4 border-t border-gray-100 bg-gray-50">
                    <div className="flex flex-col gap-3">
                      <button className="btn-primary flex items-center justify-center space-x-2 text-sm py-3 px-4 w-full">
                        <Mail className="w-4 h-4" />
                        <span>Contact</span>
                      </button>
                    </div>
                  </div>

                  {/* Réseaux sociaux */}
                  <div className="px-4 py-3 border-t border-gray-100 bg-white">
                    <div className="flex items-center justify-center gap-4">
                      {socialLinks.map((link, i) => (
                        <a 
                          key={i} 
                          href={link.href} 
                          aria-label={link.label} 
                          className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {link.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
};

export default Header; 