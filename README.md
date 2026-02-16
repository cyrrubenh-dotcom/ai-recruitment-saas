# MatchAI Recruit Frontend

Frontend de **MatchAI Recruit** construit avec **Next.js 14 (App Router)** et **Tailwind CSS**.

## Fonctionnalités incluses

- Authentification: page de connexion (`/login`)
- Dashboard RH (`/`)
- Liste des offres (`/offers`)
- Liste des candidats (`/candidates`)
- Composants réutilisables:
  - `NavBar`
  - `JobCard`
  - `CandidateCard`
- Service API centralisé dans `lib/api.js`
- Tests unitaires des pages et composants avec Vitest + Testing Library

## Prérequis

- Node.js 18+
- npm 9+

## Installation

```bash
npm install
```

## Variables d'environnement

Créer un fichier `.env.local`:

```bash
NEXT_PUBLIC_API_BASE=https://api.matchai.local
```

## Lancer le projet en développement

```bash
npm run dev
```

Application disponible sur [http://localhost:3000](http://localhost:3000).

## Build de production

```bash
npm run build
npm run start
```

## Lancer les tests unitaires

```bash
npm run test
```

## Structure simplifiée

```text
app/
  layout.jsx
  page.jsx
  login/page.jsx
  offers/page.jsx
  candidates/page.jsx
components/
  NavBar.jsx
  JobCard.jsx
  CandidateCard.jsx
lib/
  api.js
__tests__/
  components/
  pages/
```
