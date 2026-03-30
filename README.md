# 🚗 FR SIGNATURE AUTO — Site Web Complet

Site de photographie automobile et motorsport de **Faniry "FR" Raolison**.

---

## 📁 Structure du Projet

```
fr-signature-auto/
│
├── server.js                  ← Point d'entrée du serveur
├── package.json               ← Dépendances Node.js
│
├── backend/
│   ├── routes/
│   │   ├── reservations.js    ← Routes API réservations
│   │   └── portfolio.js       ← Routes API portfolio
│   ├── controllers/
│   │   ├── reservationController.js  ← Logique métier réservations
│   │   └── portfolioController.js    ← Logique métier portfolio
│   └── data/
│       ├── reservations.json  ← Base de données des réservations
│       └── portfolio.json     ← Données du portfolio
│
├── frontend/
│   ├── index.html             ← Page principale du site
│   ├── admin.html             ← Interface admin (gérer les réservations)
│   ├── css/
│   │   └── style.css          ← Styles personnalisés
│   └── js/
│       ├── main.js            ← JavaScript du site principal
│       └── admin.js           ← JavaScript de l'admin
│
└── public/
    └── uploads/               ← Dossier pour vos vraies photos
```

---

## 🚀 Lancer le Site en Local (sur votre ordinateur)

### 1. Installer Node.js
Télécharger sur https://nodejs.org (version LTS recommandée)

### 2. Installer les dépendances
```bash
cd fr-signature-auto
npm install
```

### 3. Démarrer le serveur
```bash
node server.js
```

### 4. Ouvrir dans le navigateur
```
http://localhost:3000
```

✅ Votre site est visible !  
🔧 Interface admin : http://localhost:3000/admin.html

---

## 🌐 Mettre en Ligne sur Internet (pour "fr signature auto" soit trouvable sur Google)

### Option 1 — GRATUIT : Render.com (recommandé pour débuter)

1. Créer un compte sur https://render.com
2. Connecter votre GitHub (créer un repo et y mettre le code)
3. Cliquer "New Web Service"
4. Sélectionner votre repo
5. Configurer :
   - **Build Command** : `npm install`
   - **Start Command** : `node server.js`
6. Cliquer "Deploy"

→ Render vous donne une URL gratuite du type : `https://fr-signature-auto.onrender.com`

---

### Option 2 — Domaine personnalisé (frsignatureauto.com)

1. Acheter le domaine sur **Namecheap** ou **Gandi** (env. 10-15$/an)
2. Héberger sur **Railway** ou **Render** (plan payant ~5$/mois)
3. Dans le panneau DNS du domaine, pointer vers votre hébergeur

→ Votre site sera visible sur `https://frsignatureauto.com`

---

### Option 3 — Hébergement local partagé (si vous avez un PC allumé 24h/24)

1. Utiliser **ngrok** pour exposer votre serveur local :
   ```bash
   npm install -g ngrok
   ngrok http 3000
   ```
2. ngrok vous donne une URL publique temporaire

---

## 🔑 API — Endpoints Disponibles

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET`   | `/api/portfolio` | Toutes les photos |
| `GET`   | `/api/portfolio?category=racing` | Filtrer par catégorie |
| `POST`  | `/api/reservations` | Nouvelle réservation |
| `GET`   | `/api/reservations` | Toutes les réservations (admin) |
| `PATCH` | `/api/reservations/:id/status` | Changer le statut |
| `DELETE`| `/api/reservations/:id` | Supprimer une réservation |

---

## 📸 Ajouter vos vraies photos

1. Mettre vos photos dans le dossier `public/uploads/`
2. Modifier `backend/data/portfolio.json` :
   ```json
   {
     "id": 10,
     "category": "racing",
     "title": "Mon Titre",
     "description": "Description",
     "image": "/uploads/ma-photo.jpg"
   }
   ```

---

## 📧 Activer les Emails de Notification (optionnel)

Dans `backend/controllers/reservationController.js`, vous pouvez activer nodemailer pour recevoir un email à chaque nouvelle réservation. Contactez-moi pour la configuration.

---

## 🔐 Sécuriser l'Admin

Actuellement l'admin est accessible à tous. Pour le protéger, ajoutez un mot de passe dans `server.js` avec le middleware `express-basic-auth`.

---

Créé avec ❤️ pour FR SIGNATURE AUTO | Faniry Raolison Photography
