# Site de Communication pour Appels

Ce site permet aux utilisateurs de s'inscrire pour obtenir un ID unique, puis d'appeler d'autres utilisateurs en entrant leur ID. Les appels utilisent WebRTC pour la communication vidéo/audio en peer-to-peer.

## En Bref : Ce qu'il faut installer et faire

### Pour déployer en ligne (accessible partout) :
1. **Installez Node.js** (si pas déjà installé) : Téléchargez depuis [nodejs.org](https://nodejs.org/).
2. **Installez Git** : Téléchargez depuis [git-scm.com](https://git-scm.com/).
3. **Installez Heroku CLI** : Suivez [ce guide](://httpsdevcenter.heroku.com/articles/heroku-cli).
4. **Créez un compte Heroku** : [heroku.com](https://www.heroku.com/).
5. Ouvrez un terminal dans le dossier du projet :
   ```
   git init
   git add .
   git commit -m "Initial commit"
   heroku login
   heroku create nom-unique-pour-votre-app
   git push heroku main
   heroku open
   ```
   Votre site sera accessible à `https://nom-unique-pour-votre-app.herokuapp.com`.

### Pour l'utiliser comme une app sur téléphone :
Oui, possible ! J'ai ajouté les fonctionnalités PWA (Progressive Web App). Après déploiement, sur mobile :
- Ouvrez le site dans Chrome/Safari.
- Ajoutez à l'écran d'accueil (icône "Ajouter à l'écran d'accueil").
- Ça s'ouvrira comme une app native.

## Fonctionnalités

- Inscription avec nom et email pour générer un ID unique
- Interface d'appel avec saisie de l'ID de l'utilisateur cible
- Appels vidéo/audio en temps réel
- Signalisation via Socket.io
- PWA : Installable sur mobile comme une app

## Installation et Exécution Locale

1. Assurez-vous d'avoir Node.js installé (version 14 ou supérieure).
2. Clonez ou téléchargez les fichiers du projet.
3. Ouvrez un terminal dans le dossier du projet.
4. Installez les dépendances : `npm install`
5. Lancez le serveur : `npm start`
6. Ouvrez http://localhost:3000 dans votre navigateur.

## Déploiement en Production

Pour que tout le monde puisse accéder au site et passer des appels, vous devez le déployer sur un serveur accessible depuis Internet. Voici les options :

### Option 1 : Déploiement sur Render (Recommandé - Plus simple que Heroku)

Render est gratuit pour commencer et ne nécessite pas de carte de crédit.

1. Créez un compte sur [Render](https://render.com/).
2. Connectez-vous et cliquez sur "New" > "Web Service".
3. Connectez votre compte GitHub (ou téléchargez les fichiers manuellement).
4. Sélectionnez le dépôt Git ou uploadez les fichiers.
5. Configurez :
   - **Runtime** : Node
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Port** : 3000 (ou laissez par défaut)
6. Cliquez sur "Create Web Service".
7. Votre site sera accessible à une URL comme `https://your-app-name.onrender.com`.

### Option 2 : Déploiement sur Heroku

Si vous préférez Heroku :

1. Créez un compte sur [Heroku](https://www.heroku.com/).
2. Installez la CLI Heroku : [https://devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)

3. **Initialisez un dépôt Git :**
   ```
   git init
   git add .
   git commit -m "Initial commit"
   ```

4. **Connectez-vous à Heroku :**
   ```
   heroku login
   ```

5. **Créez une application Heroku :**
   ```
   heroku create nom-de-votre-app
   ```
   (Remplacez `nom-de-votre-app` par un nom unique)

6. **Déployez l'application :**
   ```
   git push heroku main
   ```

7. **Ouvrez l'application :**
   ```
   heroku open
   ```

Votre site sera maintenant accessible à l'adresse `https://nom-de-votre-app.herokuapp.com`.

### Notes Importantes pour WebRTC

- WebRTC nécessite une connexion sécurisée (HTTPS), ce que Heroku fournit automatiquement.
- Pour les appels entre utilisateurs sur différents réseaux, WebRTC utilise des serveurs STUN/TURN. Le code inclut un serveur STUN par défaut, mais pour une meilleure fiabilité, vous pouvez ajouter un serveur TURN si nécessaire.
- Assurez-vous que les utilisateurs acceptent l'accès à la caméra et au micro lors des appels.

### Dépannage

- Si les appels ne fonctionnent pas, vérifiez la console du navigateur pour les erreurs.
- Pour les appels entre utilisateurs sur des réseaux différents, un serveur TURN peut être nécessaire (services payants comme Twilio TURN ou open-source).

## Technologies Utilisées

- Node.js
- Express
- Socket.io
- Simple-peer (pour WebRTC)
- HTML/CSS/JavaScript
- PWA (manifest.json, service worker)

## Licence

Ce projet est open-source. Modifiez-le selon vos besoins.
