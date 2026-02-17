# TOMS — Inventory Intelligence Dashboard

A mock React application for a New England variety store's inventory intelligence system. Three-tier dashboard (Daily Pulse, Inventory Health, Buying Intelligence) with an AI copilot chat panel on every screen.

## Prerequisites

### macOS

1. **Install Homebrew** (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install Node.js** (v18 or later):
   ```bash
   brew install node
   ```

3. **Verify installation:**
   ```bash
   node --version   # should print v18.x or later
   npm --version    # should print 9.x or later
   ```

## Install Dependencies

From the `frontend/` directory:

```bash
cd frontend
npm install
```

## Run (Development)

```bash
npm run dev
```

Opens at **http://localhost:5173/**. Hot-reloads on file changes.

## Build (Production)

```bash
npm run build
```

Output goes to `frontend/dist/`. To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
frontend/src/
  styles/         CSS files (theme tokens, layout, cards, chat, charts)
  context/        React context (dark/light theme)
  layouts/        Main 3-column layout (sidebar | dashboard | chat)
  components/
    common/       Reusable components (KPICard, StatusBadge, Sidebar, ThemeToggle)
    chat/         AI copilot chat panel
    dashboard/
      tier1/      Daily Pulse — KPI cards, revenue charts
      tier2/      Inventory Health — stockout alerts, dead stock, seasonal readiness
      tier3/      Buying Intelligence — SKU productivity, ABC/XYZ, closeout tracker
  data/           Mock data (hardcoded from 2025 sales analysis)
  types/          TypeScript interfaces
```

## Tech Stack

- **Vite** — build tool
- **React 19** + **TypeScript**
- **Tailwind CSS v4** — utility styling + CSS custom properties for theming
- **Recharts** — bar charts, sparklines, scatter plots
- **React Router** — tier navigation
- **Lucide React** — icons

## Theme

Dark/light mode toggle in the sidebar (sun/moon icon). Defaults to dark. Colors are Apple-inspired with no purple. Theme persists to localStorage.
