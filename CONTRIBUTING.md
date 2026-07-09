# Contributing to Nexus

Thank you for your interest in contributing to Nexus! As an open-source spatial workspace engineered for High-End Full-Stack development, we uphold a very high standard for UX and architectural integrity.

## Our Philosophy

*   **Zero-Compromise UI**: We strictly adhere to our bespoke Glassmorphic design system using pure CSS variables. Do not introduce UI frameworks like Tailwind, Bootstrap, or Material UI.
*   **Physics Over Transitions**: Elements should feel physical. Use `framer-motion` springs instead of linear CSS transitions whenever possible.
*   **CRDT First**: All state that needs to be synchronized must be modeled via `Yjs`.

## Getting Started

1.  Fork the repository and clone it locally.
2.  Install dependencies: `npm install`
3.  Run the development server: `npm run dev`

## Pull Request Process

1.  Ensure your code passes the TypeScript compiler (`npm run build`).
2.  Update the `README.md` with details of changes to the interface or architecture.
3.  Submit your PR with a clear, descriptive title and a summary of the problem it solves.

## Reporting Issues

If you find a bug, please create an issue on GitHub with:
*   A clear title and description.
*   Steps to reproduce the bug.
*   Expected vs. actual behavior.

Thank you for helping make Nexus the ultimate spatial collaboration tool!
