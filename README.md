# ZMAN Sportsbook

A modern, animated live sportsbook UI/UX demo built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

> **Disclaimer:** ZMAN is a play-money frontend simulator created for UI/UX demonstration purposes only. All balances, odds, transactions, and settlements are simulated locally in the browser — no real money or payment methods are used.

---

## Features

- **Dark Obsidian Design System** — High-contrast dark palette with electric emerald accents, glassmorphic navigation, and `tabular-nums` typography so live odds and scores never jitter.
- **Smooth Animations (Framer Motion)** — Shared-element `layoutId` tab and filter indicators, animated `AnimatePresence` drawers and modals, score-change pops, odds-shift directional flashes (green ▲ / red ▼), and tactile button press feedback.
- **Featured Hero Spotlight** — Auto-rotating match carousel with dynamic team-color ambient glows, live scoreboard, animated win-probability bar, and 1-click bet pills.
- **Live Simulated Odds & Scores Feed** — Real-time scrolling ticker bar, periodic odds movements across Football, Basketball, Tennis, MMA/UFC, Esports, and Formula 1, plus live score updates.
- **Match Detail Drawer** — Slide-over panel featuring animated match stats comparison bars and category-filtered betting markets (`Main`, `Totals`, `Handicap`, `Props`).
- **Interactive Bet Slip** — Sticky desktop panel and mobile slide-out drawer supporting:
  - **Single** and **Parlay (Combo)** modes
  - Quick stake presets (`$10`, `$25`, `$50`, `$100`, `Max`)
  - Automatic live odds syncing inside the slip
  - Optional **+20% Parlay Boost** on 2+ leg combos
  - Decimal (`DEC`) and American (`US`) odds format toggle
- **My Bets, Cash-Out & Simulator** — Filter open/settled slips, test dynamic **Cash-Out** quotes, or click **Simulate Result** to trigger instant wins/losses.
- **Demo Wallet & Persistence** — Instant virtual top-ups, transaction ledger, favorites, and settings persisted in `localStorage`.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion**
- **Lucide React**

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/ITECHsoftware00/Zman-betting-.git
cd Zman-betting-

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks |

---

## Project Structure

```text
src/
├── components/
│   ├── BetSlip.tsx            # Single/Parlay slip, quick stakes, boost math
│   ├── HeroSpotlight.tsx      # Featured match carousel with 1-click odds
│   ├── MatchCard.tsx          # Event cards with live odds flash & win prob bar
│   ├── MatchDetailDrawer.tsx  # Slide-over stats & full market categories
│   ├── MyBetsView.tsx         # Open/settled bets, Cash-Out & result simulator
│   ├── Navbar.tsx             # Sticky glass nav, search, odds toggle, wallet
│   ├── PromotionsView.tsx     # Interactive +20% Parlay Boost & reload bonus
│   ├── Sidebar.tsx            # Sports menu, Live & Favorites quick filters
│   └── WalletModal.tsx        # Virtual balance top-up & transaction ledger
├── data/
│   └── matches.ts             # Mock sports, leagues, teams, stats & markets
├── utils/
│   └── odds.ts                # Odds formatting, currency & cash-out helpers
├── App.tsx                    # App state, live odds/score engine, persistence
├── index.css                  # Theme tokens, scrollbar & odds flash keyframes
└── types.ts                   # Shared TypeScript interfaces
```

---

## License

Licensed under the [MIT License](LICENSE).
