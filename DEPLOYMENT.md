# Guide de Déploiement - Site Web COBAC

Ce guide explique comment déployer le site web de la COBAC en production.

## 🚀 Options de Déploiement

### 1. Vercel (Recommandé)

Vercel est une plateforme de déploiement moderne qui s'intègre parfaitement avec React.

#### Étapes de déploiement sur Vercel :

1. **Créer un compte Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Créez un compte avec votre GitHub/GitLab

2. **Connecter votre repository**
   - Cliquez sur "New Project"
   - Importez votre repository GitHub
   - Vercel détectera automatiquement que c'est un projet React

3. **Configuration automatique**
   - Framework Preset: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

4. **Variables d'environnement (optionnel)**
   ```env
   REACT_APP_API_URL=https://api.cobac.int
   REACT_APP_CONTACT_EMAIL=contact@cobac.int
   ```

5. **Déployer**
   - Cliquez sur "Deploy"
   - Votre site sera disponible en quelques minutes

### 2. Netlify

Netlify est une autre excellente option pour le déploiement.

#### Étapes de déploiement sur Netlify :

1. **Créer un compte Netlify**
   - Allez sur [netlify.com](https://netlify.com)
   - Créez un compte

2. **Déployer depuis Git**
   - Cliquez sur "New site from Git"
   - Connectez votre repository
   - Configurez les paramètres :
     - Build command: `npm run build`
     - Publish directory: `build`

3. **Configuration personnalisée**
   ```toml
   # netlify.toml
   [build]
     command = "npm run build"
     publish = "build"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

### 3. Serveur Web Traditionnel

Pour un déploiement sur votre propre serveur :

1. **Construire l'application**
   ```bash
   npm run build
   ```

2. **Uploader les fichiers**
   - Uploadez le contenu du dossier `build/` sur votre serveur web
   - Configurez votre serveur web (Apache/Nginx) pour servir les fichiers statiques

3. **Configuration Nginx (exemple)**
   ```nginx
   server {
       listen 80;
       server_name cobac.int www.cobac.int;
       root /var/www/cobac-website;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       # Cache pour les assets statiques
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

## 🔧 Configuration Avancée

### Variables d'Environnement

Créez un fichier `.env.production` pour la production :

```env
REACT_APP_SITE_URL=https://www.cobac.int
REACT_APP_API_URL=https://api.cobac.int
REACT_APP_ANALYTICS_ID=GA_TRACKING_ID
```

### Optimisation des Performances

1. **Compression Gzip**
   ```nginx
   gzip on;
   gzip_vary on;
   gzip_min_length 1024;
   gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
   ```

2. **Cache des Assets**
   ```nginx
   location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
   }
   ```

### Sécurité

1. **Headers de Sécurité**
   ```nginx
   add_header X-Frame-Options "SAMEORIGIN" always;
   add_header X-XSS-Protection "1; mode=block" always;
   add_header X-Content-Type-Options "nosniff" always;
   add_header Referrer-Policy "no-referrer-when-downgrade" always;
   add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
   ```

2. **HTTPS**
   - Configurez un certificat SSL (Let's Encrypt recommandé)
   - Redirigez tout le trafic HTTP vers HTTPS

## 📊 Monitoring et Analytics

### Google Analytics

Ajoutez Google Analytics en modifiant `public/index.html` :

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### Monitoring des Erreurs

Intégrez Sentry pour le monitoring des erreurs :

```bash
npm install @sentry/react @sentry/tracing
```

```javascript
// src/index.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

## 🔄 Mise à Jour Continue

### GitHub Actions (CI/CD)

Créez `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🚨 Troubleshooting

### Problèmes Courants

1. **Erreur 404 sur les routes**
   - Configurez votre serveur pour rediriger vers `index.html`
   - Vérifiez la configuration des routes

2. **Assets non chargés**
   - Vérifiez les chemins dans `public/index.html`
   - Assurez-vous que tous les fichiers sont uploadés

3. **Performance lente**
   - Activez la compression Gzip
   - Optimisez les images
   - Utilisez un CDN pour les assets statiques

### Support

Pour toute question concernant le déploiement, contactez l'équipe technique.

---

**COBAC** - Commission Bancaire de l'Afrique Centrale  
*Stabilité et solidité du système bancaire de la CEMAC* 