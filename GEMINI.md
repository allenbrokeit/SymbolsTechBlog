# Symbols Tech Blog

## Project Overview
This project is a technical blog application built using the [Symbols.app](https://symbols.app/) (`smbls`) design-system framework. It is a web application utilizing DOMQL for its UI architecture, structured with dedicated pages, components, and a centralized design system.

The main technologies used include:
- **Framework:** `smbls` (Symbols framework / DOMQL)
- **Bundler:** Parcel
- **Language:** JavaScript (ES Modules)

The core application code is located in the `symbols/` directory, which follows a typical Symbols app structure including `components/`, `pages/`, `designSystem/`, and state management (`state.js`). `symbols.json` serves as the primary configuration file for the Symbols platform integration.

## Building and Running

The project relies on `npm` for dependency management and the `smbls` CLI for development and build tasks.

- **Start Development Server:**
  ```bash
  npm start
  # or directly: smbls start
  ```
  This command starts the local development server.

- **Build for Production:**
  ```bash
  npm run build
  # or directly: smbls build
  ```
  This command bundles the application for production deployment using Parcel.

## Architecture and Development Conventions

- **Framework Rules:** As a Symbols framework application, all UI components and pages must adhere to the Symbols/DOMQL v3 specification. The UI structure is declarative and defined through JavaScript object configurations.
- **Directory Structure:**
  - `symbols/components/`: Reusable DOMQL components (e.g., `BlogCard.js`, `Navbar.js`, `PageHeader.js`).
  - `symbols/pages/`: Route-based views (e.g., `index.js`, `article.js`, `posts.js`).
  - `symbols/designSystem/`: Defines the theme, tokens, colors, spacing, and typography applied across the application.
  - `symbols.json`: Project configuration linking the local repository to the Symbols cloud project.
- **Code Style:** Uses modern ES6+ features and ES Modules (`import`/`export`). Components extend existing Symbols primitives or generic DOMQL tags and receive styling via the design system tokens.
- **Assistant Guidelines:** When working on this codebase, leverage the available `symbols-mcp` tools for component generation, code conversion (React/HTML to DOMQL), and compliance auditing against the DOMQL v3 specification. Ensure UI changes strictly follow the established centralized design system (`symbols/designSystem/`).
