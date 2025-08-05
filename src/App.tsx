import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Newsletter from './components/Newsletter';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="App">
                  <main>
        <Hero />
        {/* Section de bienvenue du SG COBAC - Style Yóri exploration */}
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Photo du SG - Style Yóri - 50% */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2 flex justify-center"
              >
                <img
                  src="/sg_cobac.jpeg"
                  alt="Secrétaire Général COBAC"
                  className="w-80 h-80 object-cover rounded-2xl shadow-lg"
                />
              </motion.div>

              {/* Contenu texte - Style Yóri - 50% */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Mot de bienvenue du Secrétaire Général
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  "Bienvenue sur le site officiel de la COBAC. Notre mission est de garantir la stabilité et la sécurité du secteur bancaire en Afrique Centrale, au service des citoyens et du développement économique régional. Découvrez notre vision, nos valeurs et notre engagement pour un secteur bancaire moderne, inclusif et sécurisé dans la CEMAC."
                </p>
                <motion.button
                  className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Apprendre plus
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section Actualités - Design amélioré */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-primary-50 relative overflow-hidden">
          {/* Décor de fond subtil */}
          <div className="absolute inset-0">
            <div className="absolute top-10 right-10 w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>
          
          <div className="container-custom relative z-10">
            {/* Header de section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
                Dernières actualités
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Actualités de la
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                  COBAC
                </span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Restez informés des dernières nouvelles, réglementations et développements du secteur bancaire en Afrique Centrale
              </p>
            </motion.div>

            {/* Grille d'actualités */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src="/slide1.jpg" 
                    alt="Nouveau règlement" 
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">Réglementation</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    12 juin 2024
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                    Nouveau règlement sur la supervision bancaire
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    La COBAC publie un nouveau règlement pour renforcer la supervision bancaire dans la zone CEMAC, avec des mesures innovantes pour la stabilité financière.
                  </p>
                  <motion.a 
                    href="#" 
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    Lire la suite
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src="/slide2.jpg" 
                    alt="Statistiques" 
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-secondary-600 text-white text-xs font-bold px-3 py-1 rounded-full">Statistiques</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    5 juin 2024
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                    Mise à jour des indicateurs statistiques
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Découvrez les nouveaux indicateurs statistiques publiés par la COBAC pour la région CEMAC, offrant une vision claire de l'évolution du secteur.
                  </p>
                  <motion.a 
                    href="#" 
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    Lire la suite
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                </div>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src="/slide3.jpg" 
                    alt="Microfinance" 
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent-600 text-white text-xs font-bold px-3 py-1 rounded-full">Microfinance</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    28 mai 2024
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                    Nouvelles instructions de microfinance
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    La COBAC publie de nouvelles instructions pour le secteur de la microfinance en Afrique Centrale, renforçant l'inclusion financière.
                  </p>
                  <motion.a 
                    href="#" 
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    Lire la suite
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Bouton "Voir plus" */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.button
                className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center">
                  Voir plus d'actualités
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Section En savoir plus - style UEMOA */}
        <Services />

       
        
        <Contact />

        {/* Newsletter Section */}
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
