# Youssef Zhar — Portfolio

Portfolio personnel de **Youssef Zhar**, développeur Web Full-Stack junior basé au Maroc. Le site présente mon parcours, mes compétences, mes projets et mes coordonnées.

🌐 **Portfolio en ligne :** https://portfolio-beta-one-jyc1duefh6.vercel.app/

## Présentation

Je suis titulaire d'un **DTS Développement Digital, option Développement Web Full-Stack (OFPPT — ISTA Témara, 2026)**. Je m'intéresse particulièrement au développement backend avec PHP/Laravel, ainsi qu'à la création d'interfaces web avec React.

Ce portfolio est une application frontend conçue pour présenter mon profil et mes réalisations.

## Technologies

- React 19
- Vite
- JavaScript
- React Router
- Framer Motion
- Tailwind CSS
- Lucide React

## Fonctionnalités et sections

Le site présente le parcours, les compétences, les projets, le formulaire de contact et les pages de confidentialité et mentions légales. Il utilise des animations d’interface légères. Le formulaire de contact passe par une fonction serveur avec limitation du nombre de requêtes.

## Lancer le projet en local

Prérequis : Node.js et npm.

```bash
git clone https://github.com/Youssef-Zhar/portfolio.git
cd portfolio
npm install
npm run dev
```

Vite affiche l'adresse locale dans le terminal. Cette commande sert à vérifier l’interface frontend ; les fonctions serveur `/api` ne sont pas exécutées par Vite seul. Pour tester le formulaire localement avec sa fonction backend, installez/ouvrez le Vercel CLI et lancez `npx vercel dev` à la racine du projet avec les variables d’environnement configurées.

Pour activer le formulaire de contact, configurez ces variables côté serveur (fichier `.env.local` en local et Environment Variables dans Vercel) :

- `WEB3FORMS_ACCESS_KEY` : clé Web3Forms utilisée uniquement par la fonction serveur.
- `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN` : identifiants Redis Upstash pour appliquer une limite atomique de 5 envois par adresse IP sur 15 minutes.

N’utilisez pas le préfixe `VITE_` pour ces variables : elles ne doivent pas être exposées au navigateur. Le formulaire échoue de manière fermée si le service de limitation de débit n’est pas configuré ou indisponible.

## Vérifications

```bash
npm run lint
npm run build
npm run preview
```

Pour générer le PDF du CV, démarrez d’abord le serveur avec `npm run dev`, puis exécutez `npm run cv:generate` dans un second terminal. Le fichier est enregistré dans `public/CV_Youssef_Zhar.pdf`.

## Liens

- **Portfolio :** https://portfolio-beta-one-jyc1duefh6.vercel.app/
- **GitHub :** https://github.com/Youssef-Zhar
- **LinkedIn :** https://linkedin.com/in/youssef-zhar-a758853aa/

## Auteur

**Youssef Zhar** — Développeur Web Full-Stack junior.

Ce projet est un portfolio personnel.
