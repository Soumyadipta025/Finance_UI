# Finance Dashboard UI

Professional finance dashboard built with React, Vite, and Tailwind CSS, with a soft lavender theme and modern animations.

## What This Project Uses

- React 19
- Vite 7
- Tailwind CSS 4
- Framer Motion (UI animations)
- Recharts (data visualization)
- Lucide React (icons)
- Context + Reducer (state management)
- LocalStorage (theme, role, and transaction persistence)

## Main Features

- Dashboard overview with animated financial stats
- Interactive statistics chart (hover motion effect)
- Spending breakdown chart
- Transactions table with search, sort, filters, and CSV export
- Role-based behavior:
  - Admin: add/edit/delete transactions
  - Viewer: read-only transactions
- Dark mode + soft lavender theme
- Responsive layout for mobile, tablet, and desktop

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview production build

```bash
npm run preview
```

## Project Structure

```
src/
  components/        # UI components (dashboard, charts, transactions)
  hooks/             # Reusable hooks
  utils/             # Utility helpers
  App.jsx            # App entry UI
  store.jsx          # Global app state (Context + reducer)
  data.js            # Seed transaction data
```

## Add This Project To GitHub

Run these commands inside the project folder:

```bash
git init
git add .
git commit -m "Add professional finance dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If a remote already exists, update it:

```bash
git remote set-url origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
