# COFRAP Frontend

Frontend React + Vite pour le système de gestion des authentifications COFRAP.

## Fonctionnalités

- ✅ Création de nouveaux identifiants (mot de passe + 2FA)
- ✅ Authentification utilisateur avec TOTP
- ✅ Affichage des QR codes pour le scan
- ✅ Gestion des sessions localStorage
- ✅ Interface en français
- ✅ Design moderne avec Tailwind CSS

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application sera disponible sur `http://localhost:3000`

### Configuration de l'API

Par défaut, le frontend cherche l'API sur `http://localhost:8080`.

Pour modifier l'URL de l'API, créez un fichier `.env.local`:

```env
VITE_API_URL=http://openfaas-gateway:8080
```

## Build

```bash
npm run build
```

Les fichiers seront générés dans le dossier `dist/`.

## Déploiement

### Local avec serve

```bash
npm install -g serve
npm run build
serve -s dist
```

### Docker

```bash
docker build -t cofrap-frontend:latest .
docker run -p 3000:3000 -e VITE_API_URL=http://openfaas-gateway:8080 cofrap-frontend:latest
```

### Kubernetes

```bash
kubectl apply -f k8s/deployment.yaml
```

## Architecture

### Pages

1. **HomePage** - Accueil avec options "Créer des identifiants" ou "Se connecter"
2. **SetupPage** - Assistant d'création (2 étapes: mot de passe + 2FA)
3. **LoginPage** - Formulaire de connexion
4. **DashboardPage** - Tableau de bord après connexion

### Services

- `src/services/api.js` - Wrapper autour des appels API OpenFaaS

### État de l'application

- Géré au niveau `App.jsx` avec `useState`
- Session persistée via `localStorage` (clé: `cofrap_user`)

## Flux utilisateur

### 1. Création d'identifiants

```
HomePage → SetupPage (Étape 1: Mot de passe)
         → SetupPage (Étape 2: 2FA)
         → LoginPage
```

### 2. Connexion

```
HomePage → LoginPage → DashboardPage
```

### 3. Renouvellement d'identifiants

```
DashboardPage (bouton "Renouveler") → SetupPage
```

## Variables d'environnement

| Variable | Description | Par défaut |
|----------|-------------|-----------|
| `VITE_API_URL` | URL de la passerelle OpenFaaS | `http://localhost:8080` |

## Notes de sécurité

- ✅ Tous les appels API utilisent HTTPS en production
- ✅ Les mots de passe ne sont jamais stockés en frontend (seulement affichés une fois avec le QR code)
- ✅ Les tokens TOTP ne sont pas persistés
- ✅ La session stocke uniquement le nom d'utilisateur

## Troubleshooting

### L'API n'est pas accessible

Vérifier la variable d'environnement `VITE_API_URL` et s'assurer que:
1. OpenFaaS est en cours d'exécution
2. L'URL est correcte
3. Les CORS sont configurés (si nécessaire)

### Les QR codes ne s'affichent pas

Vérifier dans les logs que la réponse de l'API contient bien `qrcode_base64` en tant que PNG encodé en base64.

## Développement ultérieur

- [ ] Support multilingue (i18n)
- [ ] Thème sombre
- [ ] Validation d'email
- [ ] Récupération de mot de passe
- [ ] Historique d'authentification
- [ ] Gestion de plusieurs sessions

