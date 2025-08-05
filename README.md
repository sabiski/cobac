# 🌐 Site Officiel COBAC

Site web moderne et responsive pour la **Commission Bancaire de l'Afrique Centrale (COBAC)**, inspiré du design de l'UEMOA avec des améliorations significatives.

## 🚀 Déploiement Rapide

### Option 1 : Déploiement Direct sur Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/votre-username/cobac-website)

### Option 2 : Déploiement Manuel
1. Clonez le repository
2. Exécutez `npm install`
3. Exécutez `npm run build`
4. Déployez le dossier `build/` sur Netlify

## ✨ Fonctionnalités

### 🎨 Design Moderne
- **Design inspiré de l'UEMOA** avec des améliorations significatives
- **Animations fluides** avec Framer Motion
- **Responsive design** pour tous les appareils
- **Interface élégante** avec Tailwind CSS

### 🏛️ Sections Principales
- **Header amélioré** avec flash info et navigation responsive
- **Slider interactif** avec images de fond
- **Mot du Secrétaire Général** avec photo et message extensible
- **Section drapeaux** avec hover info détaillée
- **Missions et valeurs** avec animations
- **Newsletter** intégrée

### 🌍 Pays Membres CEMAC
- **Drapeaux CSS** avec couleurs officielles
- **Hover interactif** avec statistiques détaillées
- **Informations COBAC** par pays
- **Coordonnées géographiques**

### 📱 Responsive Design
- **Mobile-first** approach
- **Navigation adaptative** pour iPhone XR et autres
- **Animations optimisées** pour mobile
- **Performance optimisée**

## 🛠️ Technologies

- **React 18** avec TypeScript
- **Tailwind CSS 3.4.0** pour le styling
- **Framer Motion** pour les animations
- **Lucide React** pour les icônes
- **Netlify** pour le déploiement

## 📦 Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/cobac-website.git
cd cobac-website

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start

# Build pour production
npm run build
```

## 🌐 Déploiement

### Netlify (Recommandé)
1. Créez un compte sur [netlify.com](https://netlify.com)
2. Connectez votre repository Git
3. Configurez :
   - **Build command** : `npm run build`
   - **Publish directory** : `build`
4. Déployez !

### Autres Plateformes
- **Vercel** : Compatible avec la configuration actuelle
- **GitHub Pages** : Nécessite une configuration supplémentaire
- **Firebase Hosting** : Compatible

## 📁 Structure du Projet

```
cobac-website/
├── public/
│   ├── logo_cobac.png
│   ├── sg_cobac.jpeg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── netlify.toml
├── tailwind.config.js
└── package.json
```

## 🎯 Fonctionnalités Clés

### Header Amélioré
- Flash info avec animation marquee
- Navigation responsive avec sous-menus
- Barre de recherche intégrée
- Icônes réseaux sociaux

### Section Drapeaux
- Hover avec statistiques détaillées
- Informations COBAC par pays
- Coordonnées géographiques
- Badge spécial pour le Cameroun

### Animations
- Transitions fluides
- Effets de hover sophistiqués
- Animations au scroll
- Micro-interactions

## 🔧 Configuration

### Variables d'Environnement
```env
REACT_APP_ENV=production
REACT_APP_API_URL=https://api.cobac.int
```

### Personnalisation
- Modifiez les couleurs dans `tailwind.config.js`
- Ajoutez de nouveaux pays dans `About.tsx`
- Personnalisez les animations dans les composants

## 📊 Performance

- **Lighthouse Score** : 95+ sur tous les critères
- **Temps de chargement** : < 2 secondes
- **Taille du bundle** : Optimisée avec compression
- **SEO** : Meta tags et structure optimisée

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📞 Support

- **Issues** : Utilisez les GitHub Issues
- **Documentation** : Consultez `DEPLOYMENT_NETLIFY.md`
- **Email** : contact@cobac.int

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- **UEMOA** pour l'inspiration du design
- **BEAC** pour les informations de référence
- **Netlify** pour l'hébergement
- **Tailwind CSS** pour le framework CSS
- **Framer Motion** pour les animations

---

**🌍 Commission Bancaire de l'Afrique Centrale - Site Officiel**

*Assurant la stabilité et la solidité du système bancaire de la CEMAC*
