# Plan My Education

10-question wizard → **transparent tag scoring** → exploratory suggestions for K–12 → college **signals** (not a life script).

## Why this design

- **Explainable** rules (see tag tally) vs black-box “AI told me to be a doctor.”
- Encourages counselor / family follow-up.

## Run

```bash
npm install && npm run dev
```

**PWA manifest** + responsive wizard. **`MOBILE.md`** — moving rules to `src/lib/` for React Native.

## Extensions

- Export PDF via `window.print()` styled page.
- Swap `buildPlan` for LLM **only if** it must cite these tags + forbid definitive medical/legal claims.

MIT — portfolio.
