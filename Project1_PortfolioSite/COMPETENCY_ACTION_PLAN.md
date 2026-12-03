# WDD 231 Competency Pass-Off Action Plan

**Portfolio target:** `Project1_PortfolioSite`  
**Team project boundary:** Keep CookItUp in its own team GitHub repository; do not merge it into the portfolio repository. Confirm the separate repository and team access before relying on it as evidence.  
**Status:** Proposed work plan. No competency is marked passed here.

## What the current files show

- The progress tracker marks three semantic/accessibility slices as peer-reviewed. The keyboard-only/browser/accessibility-check slice is unchecked, and the overall competency pass-offs are blank.
- Contracts 2–6 identify the portfolio as the learning project. Their completion/reflection evidence fields are still placeholders.
- The home page renders project cards from the `projects.js` data module. The menu button updates `aria-expanded` when clicked.
- OpenShelf currently contains a public Open Library search, loading/success/empty/error messages, and a localStorage-backed reading list and reviews. Its stylesheet import is currently commented out.
- There is no collection-to-detail URL-parameter flow in the inspected portfolio pages. The existing menu does not yet demonstrate the full keyboard, Escape, focus, and close behavior described in Contract 6.
- The site has some responsive styles and page titles, but responsive/accessibility testing, page-specific SEO, deployment status, and pass-off evidence have not been verified.

These are observations from the files, not proof that a competency has been demonstrated or passed. Confirm behavior in the running site and with the instructor/TA.

## Recommended implementation approach

Use the portfolio pages to demonstrate shared site quality and OpenShelf to demonstrate API, asynchronous behavior, data rendering, and persistence. Add one small sandbox demonstration for a URL-driven collection/detail flow and a reusable accessible disclosure or dialog. Keep the demo focused; avoid building a second full application.

## Action sequence

### 1. Establish the baseline and evidence

- [ ] Run the portfolio's Vite development server and production build; record results and any existing errors before changing code.
- [ ] Identify which pages are intended to be active, including whether OpenShelf is part of the portfolio.
- [ ] Check the actual GitHub location/remotes for CookItUp and confirm it is separate from the portfolio repo. Do not copy team-owned work or change repository settings as part of this portfolio work.
- [ ] Make a small task list with a definition of done for each change. Keep screenshots/links, test notes, and review dates for the tracker and learning-contract reflections.

**Evidence:** Baseline build output, active-page list, and verified team-repository link or note.

### 2. Complete semantic HTML and accessibility checks — Competency 1

- [ ] Review each active page's landmarks, heading order, navigation, form labels, button names, and link purpose.
- [ ] Make the skip link and main-content target consistent on every active page; ensure focus is visible for links, buttons, form controls, and custom interactions.
- [ ] Check useful alternative text for informative images and empty alternative text for decorative images.
- [ ] Test every active page with keyboard only and browser accessibility tools/checker. Record and address findings; specifically verify the menu, search, and review forms.
- [ ] Ask a peer to review each required slice, add peer name/date and evidence to the tracker, then request the instructor/TA pass-off.

**Evidence:** Keyboard test notes, accessibility-check findings and fixes, peer review details, and instructor/TA sign-off.

### 3. Make the visual system responsive and inclusive — Competency 2

- [ ] Test narrow, medium, and wide viewports, 200% zoom/text enlargement, long text, and differently shaped images; fix overflow, clipped content, and unusable layouts.
- [ ] Check whether fixed section sizing and hidden overflow interfere with long pages or zoom; make the page content determine its needed height.
- [ ] Use a consistent set of CSS custom properties for colors, spacing, and typography, and keep shared styles separate from page/component styles.
- [ ] Check text/background contrast, body text sizing, visible focus, motion preferences, and touch target size.
- [ ] Include OpenShelf styles in the active site only if OpenShelf is confirmed as an active portfolio page; verify the page remains usable with API results and saved-book forms.

**Evidence:** Viewport/zoom test matrix, contrast results, and before/after notes for any issues found.

### 4. Strengthen JavaScript, data rendering, and modules — Competencies 3–4

- [ ] Keep project data in a clear array/object structure and render repeated cards through reusable rendering functions.
- [ ] Keep event handling, data selection, and DOM rendering understandable and separated. Prefer DOM creation and `textContent` for rendered text.
- [ ] Verify project filtering, menu interaction, search submission, and reading-list review submission; test no-results and invalid/missing page-element cases where relevant.
- [ ] Add a focused sandbox collection/detail example backed by structured data in a module, rather than duplicating item markup.

**Evidence:** Explain the data flow from module to rendered UI and demonstrate event handling and filtering in the browser.

### 5. Verify the API and asynchronous states — Competency 5

- [ ] Confirm OpenShelf is an intended active page, then test a successful Open Library search and inspect request/response status and JSON in browser developer tools.
- [ ] Test loading, success, empty results, HTTP/request failure, and unexpected response data. Ensure the rest of the portfolio remains usable if the service is unavailable.
- [ ] Verify that displayed content is rendered safely and that no API secrets are needed or committed.
- [ ] Record the endpoint, tested cases, and any API usage requirements in the learning-contract evidence.

**Evidence:** Network-panel observations and reproducible notes/screenshots for each request state.

### 6. Add URL-based detail and robust interaction — Competency 6 / Contract 6

- [ ] In the sandbox demonstration, link each collection item to a URL containing its identifier. Read and validate that parameter on direct visit and refresh, then show the matching item.
- [ ] Demonstrate valid, missing, malformed, and unknown identifiers with clear recovery links/messages; do not silently substitute unrelated content.
- [ ] Add one appropriately scoped disclosure or dialog. Keep its visual, keyboard, and ARIA states synchronized; support the relevant Escape, focus movement/return, and close behavior.
- [ ] Use shared interaction logic where there is more than one instance or page that needs it; demonstrate that instances do not interfere with each other.
- [ ] Test pointer and keyboard use, direct URL entry, refresh, and small/large viewports.

**Evidence:** Example URLs and observed outcomes for every parameter case, plus a keyboard walkthrough of the open/close interaction.

### 7. Improve discoverability — Competency 7

- [ ] Give each active page a specific, accurate title and description.
- [ ] Use meaningful headings, link text, image alternatives, and page structure that accurately describe the content.
- [ ] Check that internal links reach the intended section/page and that metadata matches the page purpose.

**Evidence:** A short page-by-page metadata and link review.

### 8. Document collaboration and technical communication — Competency 8

- [ ] Create or identify a clearly scoped issue/task with a definition of done for the portfolio work.
- [ ] Record progress, blockers, questions, and decisions; include alternatives considered and the reason for the chosen approach.
- [ ] Review a peer's work with specific, respectful, actionable feedback and record the review.
- [ ] When team work is relevant, document your own contribution and integration work without claiming ownership of teammates' work. Keep CookItUp in its separate team repository.

**Evidence:** Task/issue, decision notes, peer-review record, and a clear statement of individual contribution.

### 9. Check performance and deployment — Optional Competency 9

- [ ] Run the available production build and preview; resolve build errors.
- [ ] Check image loading and avoid unnecessary script/network work. Confirm the portfolio and OpenShelf behave in the intended deployed environment, if deployed.
- [ ] Record deployment URL and verify asset paths and API behavior there. If not deployed, note that this optional slice remains to be demonstrated.

**Evidence:** Build/preview result and deployment URL or a note that deployment was not part of this pass-off.

### 10. Record debugging and responsible AI practice

- [ ] For at least one issue, record expected vs. actual behavior, reproduction steps, the hypothesis, the fix, and regression check.
- [ ] Record AI prompts or suggestions used, what was adopted/changed/rejected, and how the result was checked against course resources, browser behavior, accessibility, and tests.
- [ ] Be ready to explain the final code and identify your own design and implementation decisions.

**Evidence:** One concise debugging record and an AI-assistance reflection for the learning contract.

## Final pass-off checklist

- [ ] Update the progress tracker with evidence links/notes and peer review names/dates.
- [ ] Complete the relevant learning-contract reflection fields with truthful results; leave any untested or incomplete claims unchecked.
- [ ] Demonstrate each slice to the peer and instructor/TA, and only mark a competency passed after the required reviews and instructor/TA pass-off.
- [ ] Keep the optional performance/deployment section clearly distinguished from required competency pass-offs.
