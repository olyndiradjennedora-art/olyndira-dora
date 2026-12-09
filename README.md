# Olyndira Djenne DORA — Portfolio

Portfolio professionnel (développeuse full-stack & analyste) — design luxe espresso/or,
bilingue FR/EN, thèmes sombre & clair.

## Stack

- **React 19** + **Vite 8** + **TypeScript**
- **React Router v7** — navigation (accueil + pages détail projet)
- **Tailwind CSS v4**
- **Framer Motion** — animations
- **lucide-react** — icônes
- **i18next / react-i18next** — bilingue (FR par défaut, EN)
- **Fraunces** (titres) + **Inter** (corps)

> Ce projet utilise **bun** comme gestionnaire de paquets (pas npm).

## Installation

```bash
bun install
bun run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

## Scripts

| Commande | Description |
|---|---|
| `bun run dev` | Serveur de développement (port 3000) |
| `bun run build` | Vérification TypeScript (`tsc -b`) + build de production |
| `bun run preview` | Prévisualiser le build |
| `bun run lint` | Linter ESLint (TypeScript) |
| `bun run typecheck` | Vérification des types uniquement |

## Personnalisation

- **Photo** → remplace `src/assets/profile.jpeg`
- **Textes & traductions** → `src/i18n.ts`
- **Projets** → `src/data/projects.ts` (source unique, utilisée par la section projets et les pages détail)
- **Liens sociaux** → `src/components/Footer.tsx` et `src/components/Contact.tsx`
- **Palette & polices** → `src/index.css`

## Structure

```
src/
├── assets/                 # images (profil, screenshots, services)
├── components/             # Navbar, Hero, About, Services, Skills, Process,
│                           # Projects, Faq, Contact, Footer, Marquee, Logo,
│                           # LangSwitch, ThemeToggle, ScrollToTop
├── data/projects.ts        # source unique des projets
├── pages/                  # Home, ProjectDetail, Legal, NotFound
├── i18n.ts                 # traductions FR / EN (typées)
├── ThemeContext.tsx        # thème sombre (défaut) / clair
├── App.tsx                 # layout + routes
├── main.tsx                # point d'entrée (BrowserRouter)
└── index.css               # design system
```

## Déploiement

```bash
bun run build
# Dépose le dossier dist/ sur Vercel, Netlify ou GitHub Pages
```
