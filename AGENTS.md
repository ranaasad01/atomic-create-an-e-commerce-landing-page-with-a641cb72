# AGENTS.md

Project conventions for AI agents and humans editing this codebase.

## Original request
Create an e-commerce landing page with  authentication signup and login

## Goal
Build a bold, dark-themed e-commerce landing page with mock authentication (signup & login) using Next.js 14 App Router, TypeScript, and Tailwind CSS.

## Project type
e-commerce

## Design system — match this exactly
- Color tokens: `--background: #0F0F1A`, `--foreground: #F2F2F7`, `--card: #1A1A2E`, `--border: #2E2E4A`, `--muted-foreground: #9A9AB4`, `--primary: #E94560`, `--accent: #FF7A59`, `--ring: #E94560`, `--destructive: #DC2626`

## Existing components — reuse these, don't create near-duplicates
- Footer (components/Footer.tsx)
- LanguageToggle (components/LanguageToggle.tsx)
- LocaleProvider (components/LocaleProvider.tsx)
- Navbar (components/Navbar.tsx)

## Existing i18n namespaces
Every translation key must be namespaced (`hero.title`, never a bare `title`) so two components never collide on the same catalog slot. Reuse one of these, or pick a new, distinct name:
`login`, `login-hero`, `nav`, `signup`, `signup-hero`

When editing or adding pages: preserve the design system above, reuse existing components and the shared nav data file, and keep the established structure and tone.
