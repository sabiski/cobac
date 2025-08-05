# 🚀 Déploiement COBAC sur Netlify

## 📋 Prérequis

1. **Compte Netlify** : Créez un compte sur [netlify.com](https://netlify.com)
2. **GitHub/GitLab** : Votre code doit être sur un repository Git
3. **Node.js** : Version 18 ou supérieure

## 🔧 Configuration du Projet

### 1. Vérification de la Build
```bash
npm run build
```
Cette commande doit créer un dossier `build/` sans erreurs.

### 2. Test Local de la Production
```bash
npm install -g serve
serve -s build -l 3000
```
Visitez `http://localhost:3000` pour vérifier que tout fonctionne.

## 🌐 Déploiement sur Netlify

### Méthode 1 : Déploiement via Interface Web (Recommandé)

1. **Connectez votre repository** :
   - Allez sur [app.netlify.com](https://app.netlify.com)
   - Cliquez sur "New site from Git"
   - Choisissez votre provider (GitHub/GitLab/Bitbucket)
   - Sélectionnez votre repository COBAC

2. **Configuration de la build** :
   - **Build command** : `npm run build`
   - **Publish directory** : `build`
   - **Node version** : `18`

3. **Variables d'environnement** (optionnel) :
   - `NODE_ENV=production`
   - `REACT_APP_ENV=production`

4. **Cliquez sur "Deploy site"**

### Méthode 2 : Déploiement via CLI

1. **Installez Netlify CLI** :
```bash
npm install -g netlify-cli
```

2. **Login à Netlify** :
```bash
netlify login
```

3. **Build et déploy** :
```bash
npm run build
netlify deploy --prod --dir=build
```

### Méthode 3 : Drag & Drop

1. **Build le projet** :
```bash
npm run build
```

2. **Drag & Drop** :
   - Allez sur [app.netlify.com](https://app.netlify.com)
   - Glissez-déposez le dossier `build/` dans la zone de déploiement

## ⚙️ Configuration Avancée

### Domaine Personnalisé
1. Dans les paramètres du site Netlify
2. Allez dans "Domain management"
3. Ajoutez votre domaine personnalisé
4. Configurez les DNS selon les instructions

### Variables d'Environnement
Dans les paramètres du site :
- `REACT_APP_API_URL` : URL de votre API
- `REACT_APP_GA_ID` : ID Google Analytics
- `REACT_APP_ENV` : `production`

### Redirections
Le fichier `netlify.toml` configure déjà :
- Redirection SPA pour React Router
- Headers de sécurité
- Cache pour les assets statiques

## 🔍 Vérification Post-Déploiement

1. **Testez toutes les pages** :
   - Page d'accueil
   - Section À propos
   - Hover sur les drapeaux
   - Responsive design

2. **Vérifiez les performances** :
   - Utilisez Lighthouse
   - Vérifiez la vitesse de chargement
   - Testez sur mobile

3. **Testez les fonctionnalités** :
   - Navigation
   - Animations
   - Formulaire newsletter
   - Flash info

## 🚨 Dépannage

### Erreur de Build
```bash
# Vérifiez les logs dans Netlify
# Vérifiez localement
npm run build
```

### Problème de Routing
- Vérifiez que `netlify.toml` contient les redirections SPA
- Testez les routes directement

### Problème de Performance
- Optimisez les images
- Vérifiez la compression
- Utilisez le lazy loading

## 📊 Monitoring

### Analytics
- Intégrez Google Analytics
- Utilisez Netlify Analytics
- Configurez les événements personnalisés

### Logs
- Surveillez les logs de build
- Configurez les notifications d'erreur
- Utilisez les webhooks

## 🔄 Mise à Jour Continue

### Déploiement Automatique
- Connectez votre repository Git
- Chaque push sur `main` déclenche un déploiement
- Configurez les branches de preview

### Rollback
- Dans l'historique des déploiements
- Cliquez sur "Rollback" pour revenir à une version précédente

## 📞 Support

- **Documentation Netlify** : [docs.netlify.com](https://docs.netlify.com)
- **Support Netlify** : Via le chat dans l'interface
- **Community** : [community.netlify.com](https://community.netlify.com)

---

**🎉 Votre site COBAC est maintenant en ligne !** 