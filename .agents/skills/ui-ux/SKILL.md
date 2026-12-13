---
name: ui-ux
description: Design and improve the eSyntagma user interface with a focus on accessibility, typography, readability, usability and consistent visual identity. Use when creating or modifying pages, layouts, components or styles.
---

# eSyntagma UI/UX Design Skill

## Design direction

Create a modern, trustworthy and accessible civic information platform.

The interface should feel like a combination of:

- A modern digital public service
- A professional legal research platform
- A well-designed editorial website

Prioritize clarity over decoration and usability over visual novelty.

## Avoid AI-generated design patterns

- No unnecessary gradients or glowing effects.
- No excessive rounded corners.
- No glassmorphism.
- No decorative badges or meaningless icons.
- No excessive card-based layouts.
- No generic hero sections with oversized headings.
- No unnecessary animations.
- No excessive whitespace that reduces information density.
- No repetitive sections with identical visual structures.
- No emoji as interface icons.

Every visual element must serve a purpose.

## Visual identity

- Use a restrained, neutral color palette.
- Use deep blue as the primary accent where appropriate.
- Maintain strong text contrast.
- Prefer subtle borders over heavy shadows.
- Use consistent spacing based on a 4px or 8px system.
- Use a limited and consistent border-radius scale.
- Support light and dark themes consistently.

Respect existing design tokens before introducing new ones.

## Typography

Typography is a primary design element.

- Use fonts with excellent Greek language support.
- Establish a clear typographic hierarchy.
- Use comfortable line heights for long-form legal content.
- Limit reading width to approximately 65–80 characters.
- Avoid excessive font weights.
- Distinguish article numbers, titles, paragraphs and references.
- Never truncate important legal content.

## Layout and navigation

- Maintain a predictable page structure.
- Use consistent navigation across pages.
- Make constitutional articles easy to discover.
- Provide breadcrumbs where hierarchy matters.
- Use a table of contents for long documents.
- Clearly indicate the currently selected section.
- Preserve navigation context when moving between articles.
- Prefer editorial layouts over dashboard-style layouts for reading pages.

## Search experience

- Make search easy to discover.
- Support Greek-language queries.
- Highlight relevant matching terms.
- Clearly distinguish article numbers from article titles.
- Provide meaningful empty states.
- Preserve search queries and filters during navigation.
- Ensure search results are keyboard accessible.

## Components

- Reuse existing components before creating new ones.
- Keep buttons, inputs, dialogs and navigation consistent.
- Use icons from a single icon library.
- Prefer semantic HTML.
- Avoid unnecessary component nesting.
- Provide appropriate loading, empty and error states.
- Use skeletons that reflect the actual content layout.

## Responsive design

Design intentionally for mobile, tablet and desktop.

- Do not simply shrink desktop layouts.
- Keep legal content comfortable to read on mobile.
- Collapse secondary navigation when necessary.
- Avoid horizontal scrolling.
- Ensure touch targets are sufficiently large.
- Preserve access to search and navigation.

## Accessibility

Target WCAG 2.2 AA.

- Support full keyboard navigation.
- Provide visible focus indicators.
- Use semantic landmarks and headings.
- Provide accessible names for interactive elements.
- Never communicate meaning through color alone.
- Respect prefers-reduced-motion.
- Ensure adequate color contrast.

## Performance

- Prefer CSS over JavaScript for visual behavior.
- Prefer Server Components where appropriate.
- Avoid unnecessary client-side dependencies.
- Prevent layout shifts.
- Optimize fonts and images.
- Avoid animations that negatively affect responsiveness.

## Implementation workflow

Before making changes:

1. Inspect the existing pages, components and design tokens.
2. Identify the user's primary goal on the page.
3. Identify usability and accessibility problems.
4. Choose the simplest appropriate layout.
5. Reuse existing components and patterns.
6. Implement the changes.
7. Verify mobile and desktop behavior.
8. Check accessibility and visual consistency.

Do not redesign unrelated sections without approval.
Do not modify business logic for purely visual changes.
Do not introduce new dependencies without justification.

## Final design review

Before completing any UI task, ask:

- Is the primary action immediately clear?
- Is the content easy to scan and read?
- Does every element serve a purpose?
- Is the interface consistent with the rest of eSyntagma?
- Does it work well on mobile?
- Is it accessible?
- Does it feel intentionally designed rather than AI-generated?

If not, refine the implementation before finishing.
