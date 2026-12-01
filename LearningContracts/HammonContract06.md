# WDD 231 — Learning Contract 6

Student: Von Hammon
Project: Portfolio page
Contract period: W06-W07

Purpose
I will connect a user flow across page navigation and interface interaction. I will build a list-to-detail experience that uses URL search parameters to identify content, handle invalid or missing context clearly, and provide an accessible open-and-close interaction. I will also use AI as a design aid while making and validating the final design decisions myself.

Learning goals

1. Connect a collection view to a detail view with URL parameters
Goal: Let a visitor open an item from a collection and reach its detail view through a shareable URL.
Plan: Add a URL parameter containing the selected item's identifier to each collection link. Read the parameter on the detail page with the browser URL APIs, validate it, and use it to retrieve or select the matching data. Make sure a direct visit and refresh of a valid detail URL work.
Evidence: Selecting an item opens its matching detail page. I can directly visit or refresh that URL and explain how the URL parameter controls the data flow from the link to the displayed detail.

2. Validate identifiers and handle invalid URLs
Goal: Keep the detail experience useful when the URL is incomplete or contains an unusable identifier.
Plan: Check that the identifier is present and in the expected format before using it. Distinguish missing, malformed, and unknown identifiers where appropriate, and show a clear recovery option such as returning to the collection. Do not silently display unrelated or default detail data.
Evidence: I can demonstrate valid, missing, malformed, and unknown identifiers. Each case produces the expected detail or a clear message and next step, without breaking the page.

3. Build an accessible open-and-close interaction
Goal: Create an interaction such as a menu, modal, accordion, or disclosure whose state and behavior are clear to all users.
Plan: Represent the open or closed state consistently in the interface. Keep the visual presentation, keyboard behavior, and relevant ARIA attributes synchronized. Support the appropriate keyboard behavior, including Escape, focus movement or return, and click-away behavior for the chosen interaction.
Evidence: The interaction works by pointer and keyboard. I can explain how its state is represented and demonstrate that its visual state, keyboard behavior, and accessible state stay synchronized.

4. Reuse the interaction logic
Goal: Avoid one-off interaction code when the same behavior is needed in multiple places.
Plan: Organize the behavior so it can be reused across pages or multiple instances where the project needs it. Keep responsibilities understandable and avoid duplicating state and event-handling logic.
Evidence: I can show the interaction working in more than one place or explain how its shared logic supports reuse without interfering with other instances.

5. Use AI-assisted design thoughtfully
Goal: Use AI to explore and improve interface design while applying my own judgment and course accessibility and usability principles.
Plan: Give an AI design tool clear context, audience, content, and constraints for the collection/detail flow and open-and-close interaction. Use its suggestions as options, not as final answers. Select and refine useful ideas, check the result against the project's visual style and accessibility needs, and verify any generated code or claims before using them. Record which suggestions I adopted, changed, or rejected and why.
Evidence: I can show the design prompt or suggestions and the resulting interface, explain at least one decision I changed or rejected, and demonstrate that the final design is usable with a keyboard and at the tested screen sizes.

Work plan
1. Review the URL Parameters learning resource and identify the collection and detail content for the project.
2. Design the collection-to-detail flow, including how item identifiers will be represented in links and URLs.
3. Implement URL parameter reading and identifier validation, then render the correct detail or a useful recovery state.
4. Choose and implement one open-and-close interaction with appropriate keyboard, focus, visual, and ARIA behavior.
5. Refactor the interaction as needed so its logic can be reused across pages or multiple instances.
6. Use AI to explore design options, then refine and check the chosen design against accessibility, usability, and responsive requirements.
7. Test direct navigation, refresh, valid and invalid identifiers, keyboard interaction, Escape, focus behavior, and the interface at narrow and wide viewport sizes.
8. Record evidence and complete the reflection below.

Suggested resource: [URL Parameters](https://byui-cit.github.io/learning-modules/modules/js/url-params/ponder1/).

Completion and reflection
Evidence/links to the collection, detail page, interaction, and relevant code: [Add links or file locations.]
How the URL parameter controls the data flow: [Explain how the identifier moves from the collection link to the detail content.]
How I tested valid, missing, malformed, and unknown identifiers: [Describe the results.]
Interaction selected and how its keyboard, focus, visual, and ARIA states stay synchronized: [Describe the behavior and evidence.]
AI design support used and what I adopted, changed, or rejected: [Summarize the design process and your decisions.]
What I completed for each goal: [Summarize the work and evidence.]
Challenge and how I addressed it: [Describe one example.]
What I learned and what I will improve next: [Reflect on your progress.]

Student: ______________________________    Date: ______________
Instructor/mentor feedback: ______________________________________________