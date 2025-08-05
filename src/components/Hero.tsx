import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Building2, Shield, FileText, BarChart3, Users, Settings, BookOpen, Download, Eye, Mail, ArrowRight, Menu, X, Zap, Globe, Search, Facebook, Twitter, Linkedin, Instagram, Youtube, Phone, Clock } from 'lucide-react';

const socialLinks = [
  { icon: <Facebook className="w-4 h-4" />, href: '#', label: 'Facebook' },
  { icon: <Twitter className="w-4 h-4" />, href: '#', label: 'Twitter' },
  { icon: <Linkedin className="w-4 h-4" />, href: '#', label: 'LinkedIn' },
  { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
  { icon: <Youtube className="w-4 h-4" />, href: '#', label: 'YouTube' }
];

const languages = [
  { code: 'FR', name: 'Français', flag: '🇫🇷' },
  { code: 'EN', name: 'English', flag: '🇬🇧' },
  { code: 'PT', name: 'Português', flag: '🇵🇹' }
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

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  
  const slides = [
    {
      image: '/slide1.jpg',
      title: 'COBAC, leader de la supervision bancaire',
      subtitle: 'en Afrique Centrale',
      description: 'Promouvoir la stabilité et la sécurité du secteur bancaire pour un avenir durable.',
      flashInfo: 'FLASH INFO : Nouveau règlement COBAC sur la supervision bancaire - Publication des nouvelles instructions de microfinance - Mise à jour des indicateurs statistiques CEMAC'
    },
    {
      image: '/slide2.jpg',
      title: 'Supervision bancaire',
      subtitle: 'en zone CEMAC',
      description: 'Assurer la solidité et la sécurité du système financier de la Communauté Économique et Monétaire de l\'Afrique Centrale.',
      flashInfo: 'FLASH INFO : Nouveau règlement COBAC sur la supervision bancaire - Publication des nouvelles instructions de microfinance - Mise à jour des indicateurs statistiques CEMAC'
    },
    {
      image: '/slide3.jpg',
      title: 'Protection des déposants',
      subtitle: 'et stabilité financière',
      description: 'Garantir la sécurité des dépôts et contribuer à la stabilité monétaire et financière de la région.',
      flashInfo: 'FLASH INFO : Nouveau règlement COBAC sur la supervision bancaire - Publication des nouvelles instructions de microfinance - Mise à jour des indicateurs statistiques CEMAC'
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Recherche:', searchQuery);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Info Bar - Blue */}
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
              {/* Social Media Links */}
              <div className="hidden md:flex items-center space-x-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="hover:text-primary-200 transition-colors"
                    title={social.label}
                  >
                    {social.icon}
                  </a>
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
                
                {isLanguageOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-xl border border-secondary-100 min-w-[120px] z-50">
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
                  </div>
                )}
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

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="bg-white border-b border-secondary-200 shadow-sm" ref={searchRef}>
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
        </div>
      )}

      {/* Flash Info Bar - style UEMOA */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2">
        <div className="container-custom flex items-center gap-3">
          <Zap className="w-4 h-4 animate-pulse" />
          <span className="inline-flex items-center px-3 py-1 rounded bg-primary-900 text-white font-semibold text-xs">
            FLASH INFO
          </span>
          <div className="relative flex-1 overflow-hidden h-6">
            <div className="absolute whitespace-nowrap animate-marquee">
              Nouveau règlement COBAC sur la supervision bancaire - Publication des nouvelles instructions de microfinance - Mise à jour des indicateurs statistiques CEMAC
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Navbar Overlay dans la slide */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-white/20 backdrop-blur-md shadow-lg">
          <div className="container-custom">
            <div className="flex items-center justify-between h-16 lg:h-20">
              {/* Logo */}
              <div className="flex items-center">
                <img 
                  src="/logo_cobac.png" 
                  alt="COBAC - Commission Bancaire de l'Afrique Centrale"
                  className="h-10 lg:h-16 w-auto object-contain transition-all duration-200"
                />
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-0.5">
                {menuItems.map((item, index) => (
                  <div key={index} className="relative group">
                    <button className="flex items-center space-x-2 px-4 py-2 text-white hover:text-primary-200 transition-colors rounded-lg hover:bg-white/20">
                      {item.icon}
                      <span className="text-sm font-medium">{item.title}</span>
                      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-50">
                      <div className="p-3">
                        <div className="grid grid-cols-1 gap-0.5">
                          {item.submenu.map((subItem, subIndex) => (
                            <a
                              key={subIndex}
                              href={subItem.href}
                              className="flex items-center space-x-3 px-3 py-2.5 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 group/item text-sm"
                            >
                              <div className="text-primary-500 group-hover/item:text-primary-600 transition-colors">
                                {subItem.icon}
                              </div>
                              <span className="flex-1">{subItem.title}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </nav>

              {/* CTA Button */}
              <div className="hidden lg:flex items-center space-x-2">
                <button className="bg-white/20 hover:bg-white/30 text-white flex items-center space-x-1.5 text-sm py-2 px-3 rounded-lg transition-all duration-200">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 text-white hover:text-primary-200 transition-colors duration-200"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
            <div className="absolute top-0 left-0 right-0 bg-white shadow-2xl">
              <div className="container-custom">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between h-16 border-b border-gray-200">
                  <img 
                    src="/logo_cobac.png" 
                    alt="COBAC"
                    className="h-8 w-auto object-contain"
                  />
                  <button
                    className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Menu Content */}
                <div className="py-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
                  <nav className="space-y-2">
                    {menuItems.map((item, index) => (
                      <div key={index} className="border-b border-gray-100 last:border-b-0">
                        <button
                          className="w-full flex items-center justify-between px-4 py-4 text-left text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors"
                          onClick={() => {
                            // Toggle submenu for mobile
                            const submenu = document.getElementById(`mobile-submenu-${index}`);
                            if (submenu) {
                              submenu.classList.toggle('hidden');
                            }
                          }}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="text-primary-500">
                              {item.icon}
                            </div>
                            <span className="font-medium">{item.title}</span>
                          </div>
                          <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-200" />
                        </button>
                        
                        {/* Mobile Submenu */}
                        <div id={`mobile-submenu-${index}`} className="hidden bg-gray-50">
                          <div className="px-4 py-2 space-y-1">
                            {item.submenu.map((subItem, subIndex) => (
                              <a
                                key={subIndex}
                                href={subItem.href}
                                className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-600 hover:text-primary-600 hover:bg-white rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                <div className="text-primary-400">
                                  {subItem.icon}
                                </div>
                                <span>{subItem.title}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </nav>

                  {/* Mobile CTA Button */}
                  <div className="mt-8 px-4">
                    <button className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>Contact</span>
                    </button>
                  </div>

                  {/* Mobile Social Links */}
                  <div className="mt-8 px-4">
                    <div className="flex items-center justify-center space-x-4">
                      {socialLinks.map((link, index) => (
                        <a
                          key={index}
                          href={link.href}
                          className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                          aria-label={link.label}
                        >
                          {link.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="relative w-full h-screen">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black/40"></div>
              </div>
              
              {/* Content Overlay */}
              <div className="relative z-10 flex items-center justify-center h-full pt-20">
                <div className="container-custom text-center text-white">
                  <div className="max-w-4xl mx-auto space-y-8">
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                      {slide.title}
                      <span className="block text-primary-300">{slide.subtitle}</span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                      {slide.description}
                    </p>
                    <div className="pt-8">
                      <button className="btn-primary px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:bg-primary-700 transition-all bg-white text-primary-600 hover:text-white">
                        En savoir plus
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
