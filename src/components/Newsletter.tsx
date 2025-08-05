import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
      {/* Décor de fond premium */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-primary-200 via-primary-100 to-white rounded-full opacity-30 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-secondary-200 via-secondary-100 to-white rounded-full opacity-30 blur-2xl"></div>
      <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 bg-gradient-to-br from-primary-100 via-white to-secondary-100 rounded-full opacity-20 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto px-6"
        >
          <div className="relative">
            {/* Badge */}
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider animate-pulse">
              Nouveau
            </span>
            {/* Carte glassmorphism */}
            <div className="backdrop-blur-xl bg-white/80 border border-white/60 shadow-2xl rounded-3xl px-8 py-14 flex flex-col items-center relative overflow-hidden">
              {/* Illustration vectorielle */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="72" height="72" rx="18" fill="#F1F5FF"/>
                  <path d="M18 26L36 39L54 26" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="18" y="26" width="36" height="20" rx="4" fill="#2563EB" fillOpacity="0.08"/>
                  <rect x="18" y="26" width="36" height="20" rx="4" stroke="#2563EB" strokeWidth="2.5"/>
                </svg>
              </motion.div>
              {/* Titre avec gradient */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-extrabold text-center mb-3 bg-gradient-to-r from-primary-700 via-primary-500 to-secondary-600 bg-clip-text text-transparent"
              >
                Abonnez-vous à la newsletter
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-gray-600 mb-8 text-center text-base max-w-md"
              >
                Recevez en exclusivité les actualités, publications et informations importantes de la COBAC.
              </motion.p>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-600 font-semibold text-lg mt-4"
                >
                  Merci pour votre inscription !
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row items-center gap-4 justify-center mt-2">
                  <div className="relative w-full sm:w-auto flex-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
                    <input
                      type="email"
                      required
                      placeholder="Votre adresse email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full pl-11 pr-5 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-base bg-white/80"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-8 py-3 rounded-lg font-semibold text-base shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>S'abonner</span>
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;