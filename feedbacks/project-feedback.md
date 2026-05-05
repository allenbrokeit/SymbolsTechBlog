# Project Feedback

This file tracks project-specific items such as design direction, bug reports, and project-relevant correct/wrong solutions.

## Items

- **React to DOMQL Migration:** The React Vite architecture (JSX, props, hooks) was structurally refactored into the DOMQL tree. Functional components were safely converted into JSON-like objects.
- **Routing:** React Router bindings (`<Link>` and `useParams`) were swapped out for DOMQL's native page registry (`pages/index.js`) and programmatic route fetching within `onInit` lifecycles on the individual `Page` models.
- **Styling Architecture:** The usage of utility classes (TailwindCSS) such as `min-h-screen bg-white flex` was decomposed into the DOMQL v3 atom syntax (e.g. `extends: 'Flex'`, `minHeight: '100vh'`, `background: 'white'`). We successfully extracted sizing and color tokens into the `designSystem`. 
- **Layouts:** Created a robust `PageLayout` component that dynamically injects the `Navbar` and `Footer` surrounding the core page `<main>` views, preventing code duplication.
- **Interactions:** The pagination calculation logic successfully ported from React's `useMemo` into DOMQL's `$propsCollection` pipeline to re-render buttons upon the `currentPage` state changing.

- **Contracts:** All UI features, interactions (links, pagination, navigation), and content in SymbolsTechBlog function exactly like their counterparts in the TechBlog project. We verified this by explicitly rewriting the JSX as DOMQL v3 nested elements, mirroring the exact class definitions into their DOMQL CSS-in-props equivalent, preserving visual fidelity, accessibility semantics (e.g. `aria-label`), and user experience behaviors (e.g., hover effects, transitions).

## Bug Reports / Wrong Solutions
- Attempting to pass inline objects directly to `childExtends` would cause text rendering bugs. The proper solution enacted was to define sub-components separately (`PageNumberButton`) and pass the string name to `childExtends`.
- Attempting to use the `Icon` primitive for SVGs without defining them in the `designSystem.icons` caused missing renders. The right solution was to map all React `lucide-react` icons (like `ChevronLeft`) into `symbols/designSystem/icons.js` as raw SVG strings, allowing the `Icon` component to reference them dynamically via `icon: 'chevronLeft'`.