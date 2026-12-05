# AGENTS.md

## Project Details

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- UI Library: shadcn/ui
- Forms & Mutations: Next.js Server Actions
- Validation: Zod

## Project Structure

Follow feature-based organization and existing project conventions.

```text
src/
├── app/              # Routes and layouts
├── components/
│   ├── ui/           # shadcn components
│   └── shared/       # Reusable components
├── features/         # Feature-specific components, schemas and types
└── lib/              # Shared utilities
```

Keep business logic, UI and route handling separate. Avoid unnecessary files and folders.

## Development Guidelines

- Prefer Server Components by default.
- Use Client Components only when necessary.
- Use shadcn/ui for UI components.
- Use Tailwind CSS for styling.
- Use Server Actions for form submissions and mutations.
- Keep Server Actions in separate action files.
- Use FormData for form handling.
- Validate all submitted data on the server using Zod.
- Keep validation schemas separate from UI components.
- Prefer server-side data handling over unnecessary client-side fetching.
- Use React state only when actual interactivity requires it.
- Keep components reusable and focused on a single responsibility.

## Clean Code Rules

- Use strict TypeScript; avoid `any`.
- Follow consistent naming conventions.
- Avoid duplicated code.
- Avoid unnecessary abstractions, hooks and dependencies.
- Keep functions small and readable.
- Separate business logic from presentation.
- Reuse existing components and utilities.
- Handle errors explicitly.
- Avoid redundant comments.
- Follow existing project patterns before introducing new ones.
- Do not modify unrelated functionality.
- Use shadcn styling from global css like example colour -primary and sizeheading.
- Keep it simple and slim 
- for components that needs to have a defiend dimension dont hard code width and height to them use a wrapper componet like div and give dimesnion to it
- use semantic html tags as much as possible
- make compoents reusable 
- use only shadcn componet dont create new custom componet for those already offered by shadcn

## Core Principle

Keep the implementation simple, maintainable and consistent. Prefer built-in Next.js functionality and existing shadcn components over unnecessary custom solutions. Do not over-engineer.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
