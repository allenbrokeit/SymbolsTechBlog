# Symbols Tech Blog

A professional technical blog application built with the [Symbols.app](https://symbols.app/) framework. This project demonstrates a high-fidelity UI using **DOMQL v3**, featuring reactive state management and a centralized design system.

## Project Overview

The Symbols Tech Blog is a web application designed for performance and visual excellence. It utilizes a declarative UI architecture where components and pages are defined as JavaScript objects.

- **Architecture:** DOMQL (Document Object Model Query Language)
- **Styling:** Centralized Design System with HSL color tokens and fluid spacing
- **Bundler:** Parcel
- **State Management:** Reactive Proxy-based state (`symbols/state.js`)

## Features & Use Cases

- **Reactive UI:** Instant updates across the application using DOMQL's signal reactivity.
- **Bento Grid Layout:** Modern, responsive project and post displays.
- **Centralized Design System:** Easy theme modifications through `symbols/designSystem/`.
- **Dynamic Routing:** Built-in routing for home, post listings, and individual articles.
- **Search Engine Optimization:** Automated meta-data and semantic HTML structure.
- **Real-world Scenarios:**
    - Personal developer portfolios.
    - Corporate technical engineering blogs.
    - Documentation sites with a premium aesthetic.

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js:** v16.x or higher
- **npm:** v8.x or higher
- **Symbols CLI:** Recommended for platform sync (`npm install -g @symbo.ls/cli`)

## Installation

1. **Clone the repository:**
   ```bash
   git clone [INSERT REPOSITORY URL HERE]
   cd SymbolsTechBlog
   ```

2. **Install local dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   If using Supabase or other external integrations, create a `.env` file in the root:
   ```env
   SUPABASE_URL=[INSERT SUPABASE URL HERE]
   SUPABASE_KEY=[INSERT SUPABASE ANON KEY HERE]
   ```

## Running the Application

### Local Development
To start the development server with hot-reloading:
```bash
npm start
```
The application will be available at `http://localhost:1234`.

### Production Build
To bundle the application for production:
```bash
npm run build
```
The optimized files will be generated in the `dist/` directory.

## Testing

This project uses custom scripts for verification and consistency checks:

- **Verification:**
  ```bash
  node check_html.js
  node check_errors.js
  ```
- **Visual Auditing:**
  Use the `symbols-mcp` audit tools if available in your IDE environment to check for DOMQL compliance.

## Authors

- **G. Allen Johnson** - [LinkedIn](https://www.linkedin.com/in/g-allen-johnson/)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
