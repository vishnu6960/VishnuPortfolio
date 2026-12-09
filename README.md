# Vishnuvardhan — Portfolio

A responsive personal portfolio built with **React 18 + React Router 6** (Vite) on the front end and **Node.js + Express** on the back end.

## Structure

```
portfolio/
├── client/                 React app (Vite)
│   └── src/
│       ├── components/     Navbar, Footer, Layout, ProjectCard, Reveal, Icons…
│       ├── context/        ProfileContext (fetches /api/profile), ThemeContext (dark/light)
│       ├── pages/          Home, About, Experience, Projects, ProjectDetail, Contact, NotFound
│       └── styles/         global.css (design tokens + responsive rules)
└── server/                 Express API
    ├── data/profile.js     ← all portfolio content lives here
    ├── routes/api.js       REST endpoints
    └── index.js            API + serves client/dist in production
```

## Routes

| Path               | Page                                         |
| ------------------ | -------------------------------------------- |
| `/`                | Home — hero, stats, featured projects        |
| `/about`           | Summary, skills, education, awards           |
| `/experience`      | Work timeline                                |
| `/projects`        | Projects grouped as Professional / Personal Web Development; filter with `?category=personal` and `?tech=React.js` |
| `/projects/:slug`  | Project case study                           |
| `/contact`         | Contact details + validated form             |
| `*`                | 404                                          |

## API

| Method | Endpoint              | Description                               |
| ------ | --------------------- | ----------------------------------------- |
| GET    | `/api/health`         | Health check                              |
| GET    | `/api/profile`        | Full portfolio content                    |
| GET    | `/api/projects`       | All projects                              |
| GET    | `/api/projects/:slug` | One project                               |
| POST   | `/api/contact`        | Validates and saves to `server/data/messages.json` (rate limited) |

## Contact form email setup

The contact form emails each message to you (Reply goes straight to the visitor) and sends the visitor a short confirmation.

1. Copy `server/.env.example` to `server/.env`.
2. Turn on 2-Step Verification for your Google account, then create an **App Password** at https://myaccount.google.com/apppasswords.
3. Put the 16-character app password in `SMTP_PASS` and restart the server. The console should show `✉ Email ready`.

A backup copy of every message is also saved to `server/data/messages.json`.

## Run it

```bash
npm run install:all   # installs root, server and client dependencies
npm run dev           # API on :5000, React on :5173 (proxied /api)
```

Production:

```bash
npm run build         # builds client/dist
npm start             # Express serves the API and the built site on :5000
```

To update content, edit `server/data/profile.js` — no front-end changes needed.
