# Step 2 Audit: Semantic HTML and Accessibility

**Audit date:** 2026-12-03  
**Scope:** Home, About, Contact, OpenShelf, and the Pokemon Sandbox pages  
**Purpose:** Record findings for WDD 231 Competency 1 and related competencies. This is an implementation checklist, not an instructor/TA pass-off.

## Summary

No application source files were changed during this audit. The five pages load in the Vite development server and were reviewed in the browser. The project has a sound starting point: each page has one `main` and one `h1`, all current images have `alt` attributes, skip-link targets exist, Contact form fields have labels and native required validation, and OpenShelf exposes status messages to assistive technology.

The main issues to address are:

1. The OpenShelf mobile menu button does not open its hidden navigation.
2. The Home project filter has no accessible label.
3. The skip-link wrapper creates an extra keyboard stop on Home, About, Contact, and Sandbox.
4. The focused skip link has insufficient contrast.
5. Home, About, and Contact have unnamed sections and unnamed navigation landmarks.
6. All five pages contain an empty footer landmark.
7. Page titles/descriptions and navigation destinations are inconsistent.

## Checks performed

- Opened all five pages and inspected their browser accessibility snapshots.
- Tested menu activation with the keyboard at a narrow viewport. The browser reported a 360-device-pixel viewport corresponding to a 540 CSS-pixel viewport.
- Checked the first keyboard focus stops on Home.
- Checked the accessible names of form controls, images, sections, and navigation landmarks with a browser DOM audit.
- Checked native validation of an empty Contact form.
- Measured contrast for the existing text colors and focused skip-link text.

An automated WCAG checker such as Accessibility Insights or Lighthouse was not run. The browser accessibility snapshot and DOM checks are useful diagnostics but do not replace that required checker or peer/instructor review.

## Findings and evidence

### Page structure and names

| Page | Title / description | Navigation | Sections | Controls | Other |
| --- | --- | --- | --- | --- | --- |
| Home | Title is `Von Hammon Portfolio`; no description | Landmark has no accessible name | One unnamed section | `select#projectsFilter` has no label | Empty footer |
| About | Same generic title as Home; no description | Landmark has no accessible name | One unnamed section | No unlabeled form controls | Empty footer |
| Contact | Same generic title as Home; no description | Landmark has no accessible name | One unnamed section | Name, Email, and Message labels are associated correctly | Empty footer |
| OpenShelf | Specific title and description are present | Named `Main navigation` | Sections have accessible names | Search and review controls have labels | Status messages are exposed; empty footer |
| Sandbox | Generic title `Personal Sandbox`; no description | Named `Main navigation` | Main section has an accessible name | No unlabeled form controls | Empty footer |

Every page has one `main` and one `h1`; each skip link points to an existing target. All currently rendered images have an `alt` attribute. The project-card alternatives repeat the card titles, so review whether each image conveys additional information before deciding whether its alt text should describe the image or be empty.

### Keyboard and menu behavior

- Home, About, Contact, and Sandbox: the menu button is visible at the tested narrow viewport. Pressing Enter opens the navigation and changes `aria-expanded` from `false` to `true`.
- OpenShelf: the menu button is visible, but activating it leaves the navigation hidden and `aria-expanded` at `false`. OpenShelf loads `openshelf.js`; the menu handler is in `script.js`.
- Home keyboard order begins with the focusable `div#skipLink`, then its child link. The wrapper's `tabindex="0"` creates a redundant stop. The same wrapper pattern is present on About, Contact, and Sandbox. OpenShelf's wrapper does not have that tabindex.
- The menu's Escape behavior was not verified as part of this audit. Contract 6 calls for Escape and other interaction details.

### Focus and contrast

The focused skip link uses `#ffa0a0` over a transparent background. Its effective background is white; the measured contrast is **1.95:1**, below the usual **4.5:1** target for normal text. The current declaration `background-color: none` computes as transparent. The skip link does become positioned at the top when focused.

Measured existing body text contrast:

- `#333333` on `#ffffff`: **12.63:1**
- `#333333` on `#f5f5f5`: **11.59:1**

The CSS does not define a consistent custom `:focus-visible` treatment for interactive controls. Add one with a clearly visible outline and sufficient contrast rather than relying only on browser defaults.

### Forms and dynamic content

- Contact: Name, Email, and Message each have a matching label and `required` validation. The empty form is invalid as expected. The successful submission path and `submit_form.php` endpoint were not verified.
- OpenShelf: the search field has a label; both status messages appear as status regions; the initial search-results and saved-books containers have accessible names. Dynamic review forms create labels for the rating select and review textarea.
- Home: the project filter is the only unlabeled form control found in the initial page content.

## Recommended project changes

### Priority 1: fix keyboard and control-name issues

- [ ] In `index.html`, add a visible label associated with `#projectsFilter`.
- [ ] Remove `tabindex="0"` from the skip-link wrapper in Home, About, Contact, and Sandbox so the skip link is one keyboard stop.
- [ ] Give the skip link a high-contrast background and text color. Add a consistent `:focus-visible` style for links, buttons, and form controls in `styles/components/_header.scss` or the appropriate shared stylesheet.
- [ ] Make OpenShelf use the shared navigation behavior. A reusable navigation module is a good fit if the handler is being shared across pages; a smaller alternative is to load the existing script that contains the handler. Confirm the button's `aria-expanded` state tracks whether the navigation is actually visible.

### Priority 2: improve semantic structure and navigation

- [ ] Give the Home, About, and Contact sections accessible names tied to their headings, or use a non-section wrapper when the content is not a distinct section.
- [ ] Give every navigation landmark a consistent accessible name and set `aria-current="page"` on the current page's link.
- [ ] Make navigation labels and destinations consistent. Home's “Projects” currently points to the same URL as Home, Home's “Sandbox” points to OpenShelf, and About/Contact omit OpenShelf and Sandbox links.
- [ ] Replace empty footers with useful shared footer content or remove the empty footer elements.
- [ ] Consider rendering repeated project cards as `article` elements. Review image meaning before changing the current title-based alt text.

### Priority 3: improve discoverability and collection semantics

- [ ] Add unique, accurate titles and descriptions to Home, About, Contact, and Sandbox.
- [ ] Consider representing OpenShelf results and saved books as semantic lists so users can understand their collection structure.

## Competency mapping

- **Competency 1 — Semantic and accessible HTML:** meaningful sections, named navigation, labeled project filter, skip-link behavior, keyboard operation, image alternatives, and browser accessibility-check evidence.
- **Competency 2 — Responsive and inclusive CSS:** high-contrast visible focus, comfortable target sizes, reflow/zoom checks, and testing at narrow and wide sizes.
- **Competencies 3–4 — JavaScript, DOM, data, and modules:** shared menu behavior, accessible generated project-card elements, and clear separation/reuse of rendering and interaction logic.
- **Competency 6 — State and interaction:** synchronize menu visibility with `aria-expanded`; later demonstrate Escape, focus behavior, and other chosen interaction details.
- **Competency 7 — SEO:** unique page titles/descriptions and clear navigation link purposes.

## Learning comments

No source comments were added during this audit. When implementing, comments should explain non-obvious behavior rather than restate ordinary HTML. A useful place for one short comment is beside the shared menu handler's state update, explaining why the visible menu state and `aria-expanded` must stay synchronized for assistive-technology users. Standard labels and landmark markup should remain self-explanatory.

## Student evidence still needed

- [ ] Implement and explain the chosen semantic/accessibility fixes.
- [ ] Run a browser accessibility checker on the updated active pages and record its findings and fixes.
- [ ] Test keyboard navigation and focus on every active page; ask a peer to review and record their name/date.
- [ ] Demonstrate the work to the instructor/TA before marking Competency 1 passed.
- [ ] Separately resolve the Step 1 production-build issue: the previous portfolio build emitted only `index.html` and assets, not the other active pages.
