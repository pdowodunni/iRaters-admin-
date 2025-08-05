# iRaters Dashboard

A React-based admin dashboard for iRaters.


## Installation

```bash
# Clone repository
git clone https://github.com/pdowodunni/iRaters-admin-.git
cd iraters-dashboard

# Install dependencies
npm install

# Start development server
npm start
```

## Available Scripts

- `npm start` — Runs the app in development mode
- `npm run build` — Builds the app for production

## Project Structure

```
/src
  /components   Shared UI components
  /layouts      Layout wrappers (Dashboard, Auth)
  /pages        Feature pages (Dashboard, System, Orders, etc.)
  /utils        Utilities (export CSV, routes, sidebar items)
  /hooks        Custom React hooks
  /types        TypeScript type definitions
  /assets       Icons and static images

/public         Static assets and index.html

/tailwind.config.js  Tailwind CSS configuration
/package.json        Project metadata and scripts
``` 

## Deployment

Built files in `build/`. Deploy to Netlify, Vercel, or any static host. For Netlify, add a `_redirects` file:

```
/* /index.html 200
```
