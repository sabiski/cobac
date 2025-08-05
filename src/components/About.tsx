import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, Globe, Users, Shield, TrendingUp, Building2, Eye, CheckCircle, Zap, ArrowRight, Calendar, MapPin, Star, Mail, Send, Phone } from 'lucide-react';

const About: React.FC = () => {
  const missions = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Supervision Prudentielle',
      description: 'Contrôler la solidité financière des établissements de crédit et veiller au respect des ratios de solvabilité et de liquidité.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Protection des Dépôts',
      description: 'Garantir la sécurité des dépôts des épargnants et assurer la stabilité du système bancaire de la CEMAC.',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Stabilité Financière',
      description: 'Contribuer à la stabilité monétaire et financière de la zone CEMAC par une supervision efficace.',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Harmonisation Régionale',
      description: 'Harmoniser les pratiques bancaires et assurer une supervision cohérente dans tous les États membres.',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100'
    }
  ];

  const values = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Excellence',
      description: 'Maintenir les plus hauts standards de qualité dans nos missions de supervision.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Intégrité',
      description: 'Agir avec honnêteté, transparence et éthique dans toutes nos décisions.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Responsabilité',
      description: 'Assumer pleinement nos responsabilités envers les citoyens de la CEMAC.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Innovation',
      description: 'Adopter les meilleures pratiques internationales et innover dans nos méthodes.',
      color: 'from-purple-400 to-purple-600'
    }
  ];

  const achievements = [
    {
      icon: <Building2 className="w-6 h-6" />,
      number: '1990',
      label: 'Année de Création',
      description: 'Fondation de la COBAC'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      number: '6',
      label: 'États Membres',
      description: 'Cameroun, Tchad, Congo, Gabon, Guinée Équatoriale, RCA'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      number: '50+',
      label: 'Banques Supervisées',
      description: 'Établissements de crédit'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      number: '100%',
      label: 'Couverture CEMAC',
      description: 'Supervision complète'
    }
  ];

  const memberCountries = [
    {
      name: 'Cameroun',
      flagClass: 'flag-cameroon',
      capital: 'Yaoundé',
      description: 'Siège de la COBAC',
      population: '27.7M',
      gdp: '44.3Mds USD',
      banks: 12,
      branches: 450,
      cobacOffice: 'Bureau Principal',
      contact: '+237 222 21 24 32',
      address: 'Avenue Mitterrand, Yaoundé',
      coordinates: '3.8480° N, 11.5021° E'
    },
    {
      name: 'Tchad',
      flagClass: 'flag-chad',
      capital: 'N\'Djamena',
      description: 'Membre fondateur',
      population: '16.4M',
      gdp: '12.7Mds USD',
      banks: 8,
      branches: 120,
      cobacOffice: 'Bureau Régional',
      contact: '+235 22 51 42 00',
      address: 'Avenue Charles de Gaulle, N\'Djamena',
      coordinates: '12.1348° N, 15.0557° E'
    },
    {
      name: 'Congo',
      flagClass: 'flag-congo',
      capital: 'Brazzaville',
      description: 'Membre fondateur',
      population: '5.5M',
      gdp: '8.7Mds USD',
      banks: 6,
      branches: 85,
      cobacOffice: 'Bureau Régional',
      contact: '+242 06 668 00 00',
      address: 'Boulevard Denis Sassou Nguesso, Brazzaville',
      coordinates: '-4.2634° S, 15.2429° E'
    },
    {
      name: 'Gabon',
      flagClass: 'flag-gabon',
      capital: 'Libreville',
      description: 'Membre fondateur',
      population: '2.3M',
      gdp: '18.5Mds USD',
      banks: 9,
      branches: 95,
      cobacOffice: 'Bureau Régional',
      contact: '+241 01 76 20 00',
      address: 'Boulevard de l\'Indépendance, Libreville',
      coordinates: '0.4162° N, 9.4673° E'
    },
    {
      name: 'Guinée Équatoriale',
      flagClass: 'flag-equatorial-guinea',
      capital: 'Malabo',
      description: 'Membre fondateur',
      population: '1.4M',
      gdp: '11.8Mds USD',
      banks: 4,
      branches: 45,
      cobacOffice: 'Bureau Régional',
      contact: '+240 333 09 11 11',
      address: 'Avenida de la Independencia, Malabo',
      coordinates: '3.7503° N, 8.7377° E'
    },
    {
      name: 'République Centrafricaine',
      flagClass: 'flag-central-african-republic',
      capital: 'Bangui',
      description: 'Membre fondateur',
      population: '4.8M',
      gdp: '2.5Mds USD',
      banks: 5,
      branches: 65,
      cobacOffice: 'Bureau Régional',
      contact: '+236 21 61 00 00',
      address: 'Avenue des Martyrs, Bangui',
      coordinates: '4.3947° N, 18.5582° E'
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white via-secondary-50 to-primary-50">
      <div className="container-custom">
        {/* Permanent Flags Aside */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Globe className="w-4 h-4" />
                <span>PAYS MEMBRES DE LA CEMAC</span>
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Les 6 États Membres
              </h3>
              <p className="text-white/90 max-w-2xl mx-auto">
                Découvrez les drapeaux colorés des pays de la Communauté Économique et Monétaire de l'Afrique Centrale
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {memberCountries.map((country, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group relative"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                    <div className="w-16 h-16 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                      <div className={`w-full h-full rounded-lg shadow-lg ${country.flagClass}`}>
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">
                      {country.name}
                    </h4>
                    <p className="text-xs text-white/80">
                      {country.capital}
                    </p>
                    {country.description === 'Siège de la COBAC' && (
                      <div className="mt-2">
                        <span className="inline-flex items-center px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-medium rounded-full">
                          Siège COBAC
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Hover Info Card */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-50">
                    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-6 w-80 max-w-sm">
                      {/* Header */}
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`w-8 h-8 rounded-lg shadow-md ${country.flagClass}`}></div>
                        <div>
                          <h5 className="font-bold text-gray-900 text-lg">{country.name}</h5>
                          <p className="text-sm text-gray-600">{country.capital}</p>
                        </div>
                      </div>

                      {/* Statistics */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary-600">{country.population}</div>
                          <div className="text-xs text-gray-500">Population</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary-600">{country.gdp}</div>
                          <div className="text-xs text-gray-500">PIB</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-primary-600">{country.banks}</div>
                          <div className="text-xs text-gray-500">Banques</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-primary-600">{country.branches}</div>
                          <div className="text-xs text-gray-500">Agences</div>
                        </div>
                      </div>

                      {/* COBAC Office Info */}
                      <div className="border-t border-gray-200 pt-4 mb-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Building2 className="w-4 h-4 text-primary-600" />
                          <span className="font-semibold text-sm text-gray-900">{country.cobacOffice}</span>
                        </div>
                        <div className="space-y-1 text-xs text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Phone className="w-3 h-3" />
                            <span>{country.contact}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">{country.address}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Globe className="w-3 h-3" />
                            <span>{country.coordinates}</span>
                          </div>
                        </div>
                      </div>

                      {/* Special Badge for Cameroon */}
                      {country.description === 'Siège de la COBAC' && (
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-medium text-center">
                          Siège Principal de la COBAC
                        </div>
                      )}

                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm">
                <Shield className="w-4 h-4" />
                <span>Supervision Bancaire Unifiée</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 px-6 py-3 rounded-full text-sm font-medium mb-8"
          >
            <Shield className="w-5 h-5" />
            <span>À PROPOS DE LA COBAC</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-bold text-secondary-900 mb-8 leading-tight"
          >
            La Commission Bancaire de
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600"> l'Afrique Centrale</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-secondary-600 max-w-4xl mx-auto leading-relaxed mb-12"
          >
            Créée en 1990, la COBAC est l'autorité de supervision bancaire de la CEMAC. 
            Notre mission est d'assurer la stabilité et la solidité du système bancaire 
            en veillant au respect des règles de prudence et en protégeant les intérêts des déposants.
          </motion.p>

          {/* Quick Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: <Calendar className="w-5 h-5" />, text: "Créée en 1990", color: "from-blue-500 to-blue-600" },
              { icon: <MapPin className="w-5 h-5" />, text: "Siège à Yaoundé", color: "from-green-500 to-green-600" },
              { icon: <Star className="w-5 h-5" />, text: "Autorité suprême", color: "from-purple-500 to-purple-600" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 bg-white rounded-xl p-4 shadow-lg border border-secondary-100"
              >
                <div className={`w-10 h-10 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center text-white`}>
                  {item.icon}
                </div>
                <span className="font-semibold text-secondary-800">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Missions Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
              Nos Missions Principales
            </h3>
            <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
              La COBAC exerce ses missions dans le cadre d'une supervision moderne et efficace
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {missions.map((mission, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-secondary-100 hover:shadow-2xl transition-all duration-500 h-full">
                  <div className="flex items-start space-x-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${mission.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                      <div className="text-white">
                        {mission.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-secondary-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                        {mission.title}
                      </h4>
                      <p className="text-secondary-600 leading-relaxed">
                        {mission.description}
                      </p>
                      <motion.div
                        className="mt-4 inline-flex items-center space-x-2 text-primary-600 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300"
                        whileHover={{ x: 5 }}
                      >
                        <span>En savoir plus</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="bg-gradient-to-br from-white to-secondary-50 rounded-3xl p-12 shadow-xl border border-secondary-100">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Award className="w-4 h-4" />
                <span>NOS VALEURS FONDAMENTALES</span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
                Ce qui nous guide
              </h3>
              <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
                Ces valeurs fondamentales guident nos actions et décisions au quotidien 
                pour assurer une supervision bancaire efficace et responsable.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="group text-center"
                >
                  <div className="relative">
                    <div className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <div className="text-white">
                        {value.icon}
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full border-2 border-primary-200 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  </div>
                  <h4 className="text-xl font-bold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {value.title}
                  </h4>
                  <p className="text-secondary-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
              La COBAC en chiffres
            </h3>
            <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
              Découvrez l'impact de notre action sur le système bancaire de la CEMAC
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group text-center"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-secondary-100 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-primary-600">
                      {achievement.icon}
                    </div>
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2 group-hover:text-primary-700 transition-colors duration-300">
                    {achievement.number}
                  </div>
                  <div className="text-lg font-semibold text-secondary-900 mb-2">
                    {achievement.label}
                  </div>
                  <div className="text-sm text-secondary-600">
                    {achievement.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-20"
        >
          <div className="container-custom">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Mail className="w-4 h-4" />
                <span>NEWSLETTER COBAC</span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                Restez informé de nos dernières actualités
              </h3>
              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                Abonnez-vous à notre newsletter pour recevoir les dernières nouvelles, 
                mises à jour et publications de la COBAC directement dans votre boîte mail.
              </p>
            </div>
            
            <div className="max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      placeholder="Votre adresse email"
                      className="w-full px-4 py-4 rounded-lg border border-white/30 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                    />
                    <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                  </div>
                  <motion.button 
                    className="px-8 py-4 rounded-lg bg-white text-primary-600 font-semibold flex items-center justify-center space-x-2 hover:bg-white/90 transition-all duration-300 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5" />
                    <span>S'abonner</span>
                  </motion.button>
                </div>
                <p className="text-sm text-white/70 mt-4 text-center">
                  Nous respectons votre vie privée. Désabonnez-vous à tout moment.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 