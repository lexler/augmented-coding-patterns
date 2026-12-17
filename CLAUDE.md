# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 static documentation website that presents an evolving collection of patterns, anti-patterns, and obstacles for developing software with LLMs. The site is deployed to https://ai-coding-patterns.dev/ (Cloudflare Pages) and mirrored on GitHub Pages at https://lexler.github.io/augmented-coding-patterns/

See `specs/project.md` for the overall architecture and `specs/map.md` for the full directory map.

All development work happens in the `/website/` directory.

## Commands

From the `/website/` directory:

```bash
# Development
pnpm run dev                   # Start dev server on port 3000 with Turbopack

# Testing
pnpm test                      # Run all Jest unit tests
pnpm run test:watch           # Jest in watch mode
pnpm run test:e2e             # Run Playwright smoke tests
pnpm exec jest path/to/test.test.ts # Run single Jest test file
pnpm exec playwright test path/to/test.spec.ts # Run single Playwright test

# Quality Checks
pnpm run lint                 # Must have 0 errors, 0 warnings
pnpm run validate             # Validate relationships graph
../tools/habit-hooks.sh --all # Code-smell sensors with fix guidance (exit 1 = findings)

# Build
pnpm run build                # Create static site in out/ directory
pnpm start                    # Serve production build locally
```

## Rules

- Never hardcode category-specific logic. Always use `getCategoryConfig(category)` and `isValidCategory(category)` from `app/lib/category-config.ts`
- Always validate slugs with `validateSlug()` before file system access
- Trailing slashes required on all URLs (GitHub Pages compatibility)
- One H1 per page — first H1 is extracted as the page title, don't duplicate it
- Always use Next.js `Link` component for internal navigation (handles basePath)
- Static export only — no server-side features, API routes, or dynamic image optimization
- All pages must use `generateStaticParams()` for static generation
- Use `.nth(1)` to skip breadcrumb links when selecting pattern cards in tests

## Documentation

- `/specs/` - High-level project specs (architecture, content system, relationships, frontmatter, interactive map, website)
- `/website/CLAUDE.md` - Detailed developer guide with implementation instructions
- `/CONTRIBUTE.md` - Contribution workflow for adding content
