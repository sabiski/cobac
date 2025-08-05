import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Shield, Users, BarChart3, Download, Eye, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const services = [
    {
      id: 0,
      title: 'Règlements COBAC',
      icon: <FileText className="w-8 h-8" />,
      description: 'Ensemble des règlements édictés par la COBAC pour encadrer l\'activité bancaire',
      items: [
        { name: 'Règlement COBAC R-2023/01', date: '2023', size: '15 KB' },
        { name: 'Règlement COBAC R-2022/05', date: '2022', size: '12 KB' },
        { name: 'Règlement COBAC R-2022/03', date: '2022', size: '18 KB' },
        { name: 'Règlement COBAC R-2021/08', date: '2021', size: '22 KB' },
      ]
    },
    {
      id: 1,
      title: 'Instructions',
      icon: <Shield className="w-8 h-8" />,
      description: 'Instructions détaillées pour l\'application des règlements bancaires',
      items: [
        { name: 'Instruction COBAC I-2023/02', date: '2023', size: '8 KB' },
        { name: 'Instruction COBAC I-2023/01', date: '2023', size: '10 KB' },
        { name: 'Instruction COBAC I-2022/04', date: '2022', size: '14 KB' },
        { name: 'Instruction COBAC I-2022/02', date: '2022', size: '12 KB' },
      ]
    },
    {
      id: 2,
      title: 'Microfinance',
      icon: <Users className="w-8 h-8" />,
      description: 'Règlementation spécifique aux établissements de microfinance',
      items: [
        { name: 'Règlement Microfinance R-2023/01', date: '2023', size: '20 KB' },
        { name: 'Instruction Microfinance I-2023/01', date: '2023', size: '15 KB' },
        { name: 'Guide Microfinance 2022', date: '2022', size: '45 KB' },
        { name: 'Règlement Microfinance R-2022/03', date: '2022', size: '18 KB' },
      ]
    },
    {
      id: 3,
      title: 'Statistiques',
      icon: <BarChart3 className="w-8 h-8" />,
      description: 'Rapports et statistiques sur le secteur bancaire de la CEMAC',
      items: [
        { name: 'Rapport Annuel 2023', date: '2023', size: '2.5 MB' },
        { name: 'Statistiques Bancaires Q4 2023', date: '2023', size: '850 KB' },
        { name: 'Rapport de Supervision 2023', date: '2023', size: '1.8 MB' },
        { name: 'Indicateurs de Stabilité 2023', date: '2023', size: '650 KB' },
      ]
    }
  ];

  return (
    <section id="services" className="section-padding bg-secondary-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6"
          >
            <FileText className="w-4 h-4 mr-2" />
            Nos Services
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-secondary-900 mb-6"
          >
            Règlementation & Services
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-lg text-secondary-600 max-w-3xl mx-auto leading-relaxed"
          >
            La COBAC élabore et fait respecter les règles de prudence applicables 
            aux établissements de crédit et aux établissements de microfinance de la CEMAC.
          </motion.p>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {services.map((service, index) => (
            <motion.button
              key={service.id}
              onClick={() => setActiveTab(index)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                activeTab === index
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-secondary-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-5 h-5">
                {service.icon}
              </div>
              <span>{service.title}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-xl p-8 lg:p-12"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Service Info */}
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <div className="text-white">
                      {services[activeTab].icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                      {services[activeTab].title}
                    </h3>
                    <p className="text-secondary-600 leading-relaxed">
                      {services[activeTab].description}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-secondary-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Documents officiels et règlementaires</span>
                  </div>
                  <div className="flex items-center space-x-3 text-secondary-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Instructions détaillées d'application</span>
                  </div>
                  <div className="flex items-center space-x-3 text-secondary-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Mise à jour régulière des normes</span>
                  </div>
                </div>

                <motion.button
                  className="btn-primary mt-8 flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Voir tous les documents</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Right Column - Documents List */}
              <div>
                <h4 className="text-lg font-semibold text-secondary-900 mb-6">
                  Documents Récents
                </h4>
                <div className="space-y-4">
                  {services[activeTab].items.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-secondary-50 rounded-xl hover:bg-secondary-100 transition-colors duration-200 group"
                    >
                      <div className="flex-1">
                        <h5 className="font-medium text-secondary-900 mb-1">
                          {item.name}
                        </h5>
                        <div className="flex items-center space-x-4 text-sm text-secondary-600">
                          <span>{item.date}</span>
                          <span>•</span>
                          <span>{item.size}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <motion.button
                          className="p-2 text-secondary-400 hover:text-primary-600 transition-colors duration-200"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Voir le document"
                        >
                          <Eye className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          className="p-2 text-secondary-400 hover:text-primary-600 transition-colors duration-200"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Télécharger"
                        >
                          <Download className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Services; 