<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Design & Workflow Rules

## 1. UI Design: STRICT BAN ON DOTS & STROKES (Default Policy)
- **NO DOTS**: Never use decorative dots, status indicator dots, pulsing/blinking dots (`animate-pulse`), separator dots, or bullet dots on UI elements, badges, cards, navigation items, headers, or buttons unless the user **explicitly** requests them ("only when I want").
- **NO STROKES / ACCENT LINES / BORDERS**:
  - Never add decorative accent strokes, 1px/2px top/bottom border lines, divider lines, or container outline borders/strokes unless explicitly requested by the user.
  - Containers, cards, buttons, and floating capsules (such as the top navigation bar) must be defined cleanly by **background fill** (theme accent tints, tonal contrast, frosted blur surfaces), NOT by strokes or outlines.
- **Default Principle**: Always default to 100% clean, borderless, seamless surfaces with zero dots and zero strokes.

## 2. Git & Version Control Policy
- **NO AUTO COMMIT / NO AUTO PUSH**: Never run `git commit` or `git push` automatically. Always leave all code modifications in the local working tree for the user to review and commit manually.

## 3. Build & Verification Policy (STRICT)
- **NO TESTING OR VERIFICATION**: Do NOT run `tsc`, `npm run build`, `npm run lint`, test suites, browser verification passes, screenshots, visual checks, curl/port checks, or kill/restart `next dev` unless the user **explicitly** asks. Build cleanly and stop immediately so you don't waste time or tokens.
- **INSTANT HMR WORKFLOW**: Leave the running dev server (`http://localhost:3001`) active so edits hot-reload immediately for the user to inspect. Write clean, type-safe code directly from first principles.
