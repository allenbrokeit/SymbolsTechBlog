# Symbols Feedback

This file tracks feedback, problems, bug reports, and usage instructions for the Symbols/DOMQL v3 framework from the current session.

## DOMQL v3 Framework Conventions Utilized

- **Component Structure:** Enforced the Object Pattern (`export const Component = {}`) strictly, completely abandoning React function models.
- **Cross-File Imports:** Eliminated direct imports inside the `components/` directory. Inter-component relationships now correctly rely on the string key name referencing the root global tree (e.g., `extends: 'Navbar'`). Re-exports strictly utilize `export * from './Component.js'`.
- **Dynamic Iterations (Children):** Collections like the Blog Cards and Pagination nodes safely iterate utilizing `childrenAs: 'state'` combined with `children: (el, s) => [...]` and `childExtends: 'StringName'`.
- **Event Handlers:** Updated to the `v3` syntax structure: `onClick: (e, el, s) => { s.root.update(...) }`.
- **State Patterns:** Global data mutations correctly target `s.root.update()` rather than mutating state directly (`s.count = 1`), which causes re-renders to fail.
- **v3 Syntax & Shorthand Props:** Used native design system tokens for spacing and layout (`padding: '6 0'`, `margin: '0 0 12 0'`, `gap: '8'`) instead of raw pixel values.

## Bugs Found & Gotchas

- **Capitalized CSS Properties (Vendor Prefixes):**
  - **Bug/Wrong Solution:** Placing capitalized vendor-prefixed CSS properties (like `WebkitLineClamp: '3'` or `WebkitBoxOrient: 'vertical'`) directly at the component root.
  - **Why it happens:** DOMQL v3 strictly interprets any object key starting with an uppercase letter (PascalCase) as a nested child component (auto-extends). Thus, `WebkitLineClamp: '3'` literally creates and appends a DOM element with the text "3".
  - **Right Solution:** Place these specific properties inside a nested `style: {}` block (e.g., `style: { WebkitLineClamp: '3', WebkitBoxOrient: 'vertical' }`) to bypass the component registry and apply them strictly as CSS.
- **Component Merging & Render Order:**
  - **Bug/Wrong Solution:** When extending a layout like `extends: 'PageLayout'`, modifying a child block like `PageMain` without referencing preceding siblings (like `Navbar`) causes the layout order to break. `PageMain` can end up rendering *above* the `Navbar`.
  - **Why it happens:** Object key enumeration order changes during the deep merge when overriding nested components.
  - **Right Solution:** Explicitly redefine the order by adding an empty placeholder for the preceding sibling: `Navbar: {}, PageMain: { ... }` ensures the `Navbar` remains above `PageMain`.
- **Hover States and Translations:**
  - **Bug/Wrong Solution:** Using vertical translations on hover (`transform: 'translateY(-4px)'`) in DOMQL components to improvise effects rather than mirroring original framework styles.
  - **Right Solution:** Strictly map Tailwind hover interactions (e.g., `hover:bg-slate-50`) to the explicit `:hover` object (`:hover: { background: 'slate50' }`) to maintain design system parity.
- **Maximum Layout Constraints:**
  - **Bug/Wrong Solution:** Assigning a custom design system token directly to `maxWidth` (e.g., `maxWidth: 'maxW7xl'`) when it fails to resolve properly in complex layout wrappers.
  - **Right Solution:** Explicitly define the CSS variable value (e.g., `--max-w: '80rem'`) and assign `maxWidth: '--max-w'` to guarantee layout boundaries evaluate correctly.
- **Grid Gap Omission in CSS Parser:**
  - **Bug/Wrong Solution:** Using `gap: 'C'` on an element with `display: 'grid'` without explicitly extending the core `Grid` UIKit component. The DOMQL CSS parser may silently omit the `gap` CSS variable generation, leaving the grid items squashed.
  - **Right Solution:** Bypass the missing spacing generator by explicitly mapping the gap to the nested style block (e.g., `style: { gap: '2rem' }`). This guarantees the CSS property binds to the element structure successfully regardless of framework mapping bugs.
- **Inherited Props Clobbering Iterated Elements (`childExtends`):**
  - **Bug/Wrong Solution:** Relying on `childExtends` and `childrenAs: 'state'` inside a `Grid` container to render elements (like `BlogCard`) can result in missing formatting (like CSS grid gaps). Inherited props from the parent iteration context may clobber or incorrectly merge with the children, breaking expected layout constraints.
  - **Right Solution:** Individuate the elements into separate, explicitly declared components in the DOMQL object tree (e.g., `Card1: { extends: 'BlogCard', state: ... }`). This completely isolates the component bounds and strictly enforces the original properties without interference from iterative mapping.
- **Dynamic Property State Argument (`s` is a Function):**
  - **Bug/Wrong Solution:** Using `state: (el, s) => s?.root?.posts` under the assumption that `s` is the parent's state object. In DOMQL, when the property being evaluated is `state` itself, the `s` argument is passed as a Function (the internal state updater/handler), causing `s.root` to be `undefined` and throwing a fatal `TypeError` that aborts the entire app render, leaving a blank screen.
  - **Right Solution:** For component instances that define their own state based on a parent's state, explicitly reference the parent element's state via `el.parent.state` (e.g., `state: (el) => el.parent.state?.root?.posts?.[0]`) or rely on standard iteration patterns like `children: (el) => el.state?.root?.posts.map(...)` where `el.state` accurately points to the active element's inherited state.
- **App Bootstrap with `smbls`:**
  - **Bug/Wrong Solution:** Calling `create({ state, components, pages })` with a single argument bypasses the DOM container mapping. This results in DOMQL attempting to render the configuration object directly as HTML, generating an empty `div` devoid of router integration and UIKit bindings (leading to "Cannot read properties of undefined" for core extended components).
  - **Right Solution:** Always explicitly pass an application root object as the first argument, and the configuration as the second: `import app from './app.js'; create(app, { state, components, pages, designSystem })`. This ensures the `smbls` wrapper injects the default library (127+ components) and hydrates the global `s.root` state context properly.
- **Mathematical Scaling of Typography Strings:**
  - **Bug/Wrong Solution:** Relying on DOMQL to parse standard Tailwind typography strings (like `fontSize: 'xl'`) against a custom `typography.js` configuration. DOMQL's internal engine natively intercepts strings ending in "xl" and calculates them mathematically using a base multiplier (resulting in `xl` evaluating to `8.192px` and `5xl` evaluating to `61.03px`), which collapses vertical layout bounding boxes.
  - **Right Solution:** Bypass the mathematical engine by mapping the typography tokens to their explicit, literal CSS rem values in the component definitions (e.g., `fontSize: '1.25rem'`).
- **Mathematical Scaling of Spacing Single-Letter Tokens:**
  - **Bug/Wrong Solution:** Setting `padding: 'E 0'` or `margin: 'G'` expecting it to map to custom string variables in `spacing.js`. The parser intercepts these single letters as mathematical base multiplier steps (e.g., `16 * 1.618^n`).
  - **Right Solution:** Use explicit CSS primitives like `padding: '3rem 0'` to guarantee the spacing output matches the intended React/Tailwind design precisely without mathematical drift.
- **Font Weight String Fallback:**
  - **Bug/Wrong Solution:** Using string keys like `fontWeight: 'medium'` or `fontWeight: 'bold'`. When custom typography definitions are bypassed or fail to mount, DOMQL defaults these unmapped strings to the browser standard of `400`, thinning out the text and subtly throwing off horizontal bounding box proportions (such as `<nav>` link separation).
  - **Right Solution:** Hardcode the explicit CSS numeric equivalent (e.g., `fontWeight: '500'` for medium, `'700'` for bold) directly into the components to prevent silent fallbacks and preserve exact pixel distances.
- **Parcel Asset Import as Object (`[object Object]`):**
  - **Bug/Wrong Solution:** Importing a local image file (e.g., `import image from '../img.jpg'`) and assigning it directly to the `src` property of an `img` tag. In some Parcel/ESM environments, this returns a module object rather than a URL string, resulting in `src="[object Object]"` in the rendered DOM.
  - **Right Solution:** To ensure immediate rendering and bypass complex asset resolution logic, use the base64 data string already provided in the application state (e.g., `src: (el, s) => s.author.image`) which correctly resolves to a browser-ready image payload.

## Conflicting Instructions / Clarifications Found

- **SVGs and Icons (Conflict with previous feedback):**
  - **Conflict:** A previous feedback entry stated: *"Avoided mapping `Icon: { name: 'icon' }` into Buttons and successfully integrated standard `Svg` primitives injecting direct `html` attributes."*
  - **Correction:** This explicitly violates **Rule 9** and **Rule 29** of the Symbols/DOMQL v3 specification. The rules state: *"ALL SVGs — including brand logos, custom icons, and complex path data — MUST be stored in `designSystem/icons` and rendered via the `Icon` component. There are ZERO exceptions."* You must NEVER inline SVG markup or use `extends: 'Svg'` for icons. `Svg` is strictly for decorative/structural backgrounds.
  - **Right Solution:** Always use `Icon: { name: 'iconName' }` and register the SVG in `designSystem/icons.js`.
- **Missing CLI Commands:** The platform tool CLI (`smbls` latest version) no longer exposes the `build` or `start` commands directly, despite the starter kit templates referencing them via `npx smbls start`. Running `npm start` natively fails with "unknown command".
  - **Solution:** Bypass the `smbls` CLI runner and install `parcel`, creating a standard `index.html` root to initialize the `create({}, app)` method directly from the DOMQL library package, which safely bootstraps the components.
- **$propsCollection vs Array Mapping:** Attempting to render a dynamic array of items using `$propsCollection: (el, s) => [...]` throws a fatal console error (`Sugar component includes params for builtin components`). This is because DOMQL interprets the `$propsCollection` key as a plugin/sugar component block, conflicting with built-in element logic. 
  - **Solution:** The correct, stable pattern for array mapping is `children: (el, s) => array, childrenAs: 'state', childExtends: 'ComponentName'`.

***

## Session Token Usage & Tracking

### Step 1: Project Init
- **Prompt Characters:** 2452
- **Response Characters:** 1982
- **Total Characters:** 4434

### Step 2: Planning
- **Prompt Characters:** 2459 + 2883 = 5342
- **Response Characters:** 4880
- **Total Characters:** 10222

### Step 3: Implementation
- **Prompt Characters:** 2891 + 100 = 2991
- **Response Characters:** ~6000
- **Total Characters:** ~8991

### Step 4: Cleanup & Bug Fix
- **Prompt Characters:** 416 + 275 = 691
- **Response Characters:** ~3200
- **Total Characters:** ~3891

### Step 5: UI/UX Parity & Visual Refinement
- **Prompt Characters:** ~1000
- **Response Characters:** ~15500
- **Total Characters:** ~16500

### Step 6: Visual Spacing Adjustment
- **Prompt Characters:** ~350
- **Response Characters:** ~1000
- **Total Characters:** ~1350

### Step 7: Subtitle Padding Refinement
- **Prompt Characters:** ~400
- **Response Characters:** ~3500
- **Total Characters:** ~3900

### Step 8: Layout & Navigation Robustness Fix
- **Prompt Characters:** ~500
- **Response Characters:** ~12000
- **Total Characters:** ~12500

### Step 9: React to DOMQL Migration & Full Audit
- **Prompt Characters:** ~1600
- **Response Characters:** ~4000
- **Total Characters:** ~5600

### Step 10: Mathematical Scaling Bypass & Parity Check
- **Prompt Characters:** ~300
- **Response Characters:** ~3500
- **Total Characters:** ~3800

### Step 11: Font Weight Fallback & Nav Spacing
- **Prompt Characters:** ~200
- **Response Characters:** ~2500
- **Total Characters:** ~2700

### Step 12: Sign-Off Block & Image Resolution Fix
- **Prompt Characters:** ~400
- **Response Characters:** ~3000
- **Total Characters:** ~3400

### **Running Token Subtotals**
- **Total Prompt Characters:** ~16,226
- **Total Response Characters:** ~61,062
- **Grand Total Characters:** ~77,288
- **Estimated Token Count (Char / 4):** ~19,322 tokens used.
