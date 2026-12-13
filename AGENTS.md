## UI/UX Guidelines

When creating, reviewing or modifying any user-facing
interface, follow the instructions in:

.agents/skills/ui-ux/SKILL.md

Always prioritize:

- Professional, non-AI-generated aesthetics.
- Greek typography and readability.
- Accessibility and responsive design.
- Consistency with existing components and design tokens.
- Minimal, maintainable implementations.

Inspect existing UI patterns before introducing new ones.
Do not redesign unrelated components without approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
