# Prateek Bansal — Full-Stack Developer Portfolio

Built for the **beginner-level** task of the Full Stack Developer internship track: a personal
portfolio website with Home, About, Skills, Projects, and a validated Contact form, fully
responsive across desktop/tablet/mobile.

Built as a MERN app:

- **Client** — React (Vite) + Tailwind CSS v4 → [`client/`](client)
- **Server** — Express + MongoDB (Mongoose) + `express-validator` → [`server/`](server)

## Project structure

```
portfolio-mern/
├─ client/            React + Vite + Tailwind frontend
│  ├─ src/components/ Navbar, Hero, About, Skills, Projects, Contact, Footer
│  └─ src/data/portfolioData.js   ← all editable content (name, bio, skills, projects, links)
└─ server/            Express + MongoDB backend
   ├─ src/routes/contact.js       POST /api/contact, GET /api/contact
   ├─ src/middleware/validateContact.js  server-side validation rules
   ├─ src/models/Message.js       Mongoose schema for saved messages
   └─ api/index.js                Vercel serverless entry point
```

## Run it locally

Fastest path (from the repo root, after each `.env` is set up per the steps below):

```bash
npm install
npm run install:all
npm run dev
```

This starts client (`:5173`) and server (`:5000`) together. Or run them separately:

**1. Server**

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and set `MONGODB_URI` to a MongoDB connection string — the fastest way is a
free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (create a cluster →
Database Access → add a user → Network Access → allow your IP → Connect → copy the
`mongodb+srv://...` URI).

```bash
npm install
npm run dev
```

Server runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

**2. Client**

```bash
cd client
cp .env.example .env   # VITE_API_URL=http://localhost:5000
npm install
npm run dev
```

Client runs at `http://localhost:5173`.

## Deploying (Vercel)

Deploy the client and server as **two separate Vercel projects**:

**Server**
1. Push this repo to GitHub.
2. In Vercel → New Project → import the repo → set **Root Directory** to `server`.
3. Add environment variables: `MONGODB_URI` (your Atlas URI) and `CLIENT_ORIGIN` (your deployed
   client URL, e.g. `https://your-portfolio.vercel.app`).
4. Deploy. Note the resulting server URL (e.g. `https://your-portfolio-api.vercel.app`).

**Client**
1. New Project → same repo → set **Root Directory** to `client`.
2. Add environment variable `VITE_API_URL` = the server URL from above.
3. Deploy.

Once both are live, share the client's live link as your submission.

## Design & implementation notes (for explaining the project)

- **Layout & responsiveness**: mobile-first Tailwind utility classes (`sm:` / `md:` / `lg:`
  breakpoints); a single-column stacked layout on mobile that expands into multi-column grids
  (Hero, About, Skills, Projects, Contact) as viewport width grows. Navbar collapses into a
  hamburger menu below `md`.
- **Structure**: each section is an isolated component (`Navbar`, `Hero`, `About`, `Skills`,
  `Projects`, `Contact`, `Footer`) composed in `App.jsx`; all editable content lives in one data
  file (`src/data/portfolioData.js`) so content changes never touch component/markup code.
- **Contact form validation**: validated on both ends —
  - *Client*: inline field-level validation (required fields, email format, minimum lengths) with
    on-blur/on-change error messages before submit is even attempted.
  - *Server*: `express-validator` re-validates every field (defense in depth, since client-side
    checks can be bypassed), returns structured 400 errors, and only persists to MongoDB once a
    payload passes both layers.
- **Full-stack aspect**: the contact form isn't just a client-side stub — submissions are
  persisted via Mongoose to MongoDB, giving a real end-to-end write path (`React → Express API →
  MongoDB`), deployed as a Vercel serverless function.
