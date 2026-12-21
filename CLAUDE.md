# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Commands

```bash
pnpm dev          # run dev server on port 5173
pnpm build        # tsc type-check + vite production build
pnpm preview      # preview production build
```

## Architecture

Single-page React app showing a booster-pack opening animation for a fixed list of custom cards. No API, no routes.

- `src/data/cards.ts` lists the 16 cards (images served from `public/LFI-cards/`), shown in order.
- `usePackOpeningState` drives the phases: idle, cutting, finishing, opening, revealing, summary.
- `PackOpening` renders the current phase: `PackCutting` (swipe to cut), `PackTear`, `CardRevealStack` (flip cards one by one), `PackSummary`.

**Styling:** co-located `*.styles.tsx` files with `@emotion/styled` wrapping Chakra UI components.

**Path alias:** `~`/`@` maps to `src/` (see `vite.config.ts` and `tsconfig.json`).
