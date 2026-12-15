# UI Guidelines

This document defines the visual and interaction rules for the portfolio frontend. Every page and component follows these rules. When a decision is not covered here, choose the option that matches the palette, the accessibility rules, and the simplicity of the existing components, then add it to this document.

---

## 1. Principles

1. **Calm and warm.** The palette is earthy and low-contrast. Use it to create a quiet, editorial feel, not a loud one.
2. **Content first.** The work is the focus. Decoration supports the content and never competes with it.
3. **Clear states.** Every data view shows loading, error, and empty states, so the user always knows what is happening.
4. **Accessible by default.** Contrast, focus, labels, and motion settings are required, not optional extras.
5. **Consistent.** The same component, spacing, and colour roles appear everywhere.

---

## 2. Colour

### 2.1 Palette

| Token | Hex | Role |
|---|---|---|
| wave-900 | #2B140B | Page background (dark theme) |
| wave-800 | #4A2314 | Cards, navbar, input backgrounds |
| wave-700 | #6B3324 | Borders, hover states |
| wave-600 | #9A5A33 | Tags, secondary accents |
| wave-500 | #B9864F | Primary buttons, main accent, focus borders |
| wave-400 | #CFA474 | Links, highlights, focus ring, error text |
| wave-300 | #E0BE98 | Body text |
| wave-200 | #F0D5BA | Secondary surfaces (light theme) |
| wave-100 | #FBF1E7 | Headings, light background |

### 2.2 Colour roles (dark theme, default)

| Role | Token |
|---|---|
| Page background | wave-900 |
| Card, navbar, input background | wave-800 |
| Default border | wave-700 |
| Hover border (cards) | wave-500 |
| Heading text | wave-100 |
| Body text | wave-300 |
| Muted text (dates, captions) | wave-400 |
| Link text | wave-400, underline on hover |
| Primary button background | wave-500 |
| Primary button text | wave-900 |
| Secondary button text and border | wave-300 and wave-700 |
| Tag background | wave-800 with wave-600 border |
| Tag text | wave-300 |
| Focus ring | wave-400, 2px |

### 2.3 Contrast rules

- Body text (wave-300 on wave-900) must meet 4.5:1. Check it before using a new combination.
- Never place white text on wave-500. Use wave-900 text, which passes.
- Never use wave-400 text on wave-200 (light theme), because it fails.
- Large headings must meet 3:1, but target 4.5:1 for all text.
- Any new colour must be checked against the background it sits on, using a contrast checker, before it is added.

### 2.4 Error and success colours

The palette has no red or green, so these are the only added colours:

| Role | Colour | Rule |
|---|---|---|
| Error text | #D9534F | Use only for error messages and invalid input. Check it against wave-900 before use. |
| Success | wave-400 | Used for the success toast border and icon. No separate green. |

Do not use error red for decoration, links, or warnings.

### 2.5 Light theme (optional, not in v1)

If a light theme is added later: background wave-100, headings wave-900, body text wave-800, primary buttons wave-600 with wave-100 text. Re-check every contrast pair, because the dark-theme pairs do not carry over.

---

## 3. Typography

### 3.1 Typefaces

| Use | Family | Fallback |
|---|---|---|
| Headings and the logo | Sora | Inter, sans-serif |
| Body, labels, buttons, navigation | Inter | system-ui, sans-serif |

Load both from Google Fonts with weights 400, 500, 600, and 700 only.

### 3.2 Scale

| Element | Mobile | Desktop (sm and up) | Weight | Tailwind |
|---|---|---|---|---|
| Hero name (h1) | 36px | 60px | 700 | text-4xl sm:text-6xl |
| Page title (h1) | 28px | 36px | 700 | text-3xl sm:text-4xl |
| Section heading (h2) | 22px | 26px | 600 | text-2xl |
| Card title (h3) | 18px | 18px | 600 | text-lg |
| Body | 16px | 16px | 400 | text-base |
| Small (dates, tags, captions) | 13px | 13px | 500 | text-sm |

### 3.3 Rules

- Body line height is 1.6. Headings use 1.2 to 1.3.
- Line length for body text stays under about 70 characters. Use max-w-prose or max-w-2xl on text blocks.
- Never set body text smaller than 16px, except tags and captions at 13px.
- One h1 per page. Headings must follow the order h1, h2, h3. Do not skip levels for visual size; use classes to size them.

---

## 4. Layout and spacing

### 4.1 Containers

- Page content sits in a container with max-w-6xl (1152px) and horizontal padding px-4 on mobile, sm:px-6 on larger screens.
- Text-only blocks (about, contact intro) use max-w-2xl inside the container.

### 4.2 Vertical rhythm

| Gap | Value |
|---|---|
| Between page sections | py-16 (mobile) and sm:py-24 |
| Section heading to content | mb-8 |
| Between cards in a grid | gap-6 |
| Inside a card | p-6 |
| Between a label and its input | space-y-1.5 |
| Between form fields | space-y-5 |

### 4.3 Breakpoints

Use Tailwind's breakpoints and no others:

| Name | Width | Typical use |
|---|---|---|
| (default) | 0 to 639px | Phone: single column |
| sm | 640px | Large phone: two-column text where it helps |
| md | 768px | Tablet: two-column card grid, desktop navigation appears |
| lg | 1024px | Desktop: three-column card grid |
| xl | 1280px | Wide desktop: no change, avoid stretching content |

Test every page at 320px, 768px, 1024px, and 1440px. Nothing may scroll sideways at any width.

### 4.4 Grids

- Project and skill cards: one column on mobile, two at md, three at lg.
- Experience timeline: a single column at every width, with the dates on the left at md and above.

---

## 5. Navigation

- The navbar is sticky at the top, with a bottom border (wave-700) and a translucent wave-900 background.
- Height is 64px. The logo sits left, and links sit right.
- Links show an active state in wave-100. Inactive links use wave-400. Hover moves to wave-100.
- Below md, links collapse into a menu button with a visible label for screen readers ("Toggle navigation").
- The menu button sets aria-expanded to true or false, and closes on Escape or after selecting a link.
- The mobile menu uses full-width rows with at least 44px height for touch.
- Login appears as a link when signed out. Admin and Logout appear when signed in.

---

## 6. Components

### 6.1 Buttons

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | wave-500 | wave-900 | none | The single main action on a screen |
| Secondary | transparent | wave-300 | wave-700 | Other actions |
| Disabled | wave-700 | wave-300 at 60% | none | Unavailable actions, or while submitting |

Rules:
- One primary button per view area. A page may have a second primary only in a separate section.
- Minimum height 44px on mobile. Padding px-6 py-3 with rounded-lg.
- Hover: primary moves to wave-400. Secondary gains a wave-500 border.
- Focus: a 2px wave-400 ring, offset by 2px. Never remove the focus ring.
- While a request is in flight, disable the button and change its label, for example "Sending...".

### 6.2 Links

- Inline links use wave-400, with an underline on hover and focus.
- Navigation links have no underline by default.
- External links open in a new tab with rel="noreferrer", and their text or an aria-label says they open a new window when that is not obvious.

### 6.3 Cards

- Background wave-800, border 1px wave-700, rounded-2xl, padding p-6.
- On hover, the border moves to wave-500 and the card lifts 4px. This motion is disabled under prefers-reduced-motion.
- A card has one clear title (h3), a short description, optional tags, and optional links.
- The whole card is not a link. Only its title or link text is interactive, so keyboard users are not forced into one target.

### 6.4 Tags

- Background wave-800, border 1px wave-600, text wave-300, rounded-full, px-3 py-1, text-sm.
- Tags are informational, not interactive. Do not make them links unless they filter something.

### 6.5 Form inputs

- Background wave-800, border 1px wave-700, text wave-300, rounded-lg, px-3 py-2.5.
- Placeholder text in wave-400 at reduced opacity, and never used as the label.
- Focus: border moves to wave-500, with a 2px wave-400 ring.
- Every input has a visible label above it. The label is the only description if no hint is shown.
- Errors appear below the input in #D9534F at text-sm, with role="alert" so screen readers announce them.
- An invalid input has aria-invalid="true" and a border in #D9534F.
- Required fields are marked in the label text, not by colour alone.

### 6.6 Status views

Every API-driven area uses the same three states from the StatusView component:

| State | Appearance | Content |
|---|---|---|
| Loading | Muted text in wave-400, centred | "Loading..." Keep the same space as the content, to avoid layout shift. |
| Error | #D9534F text, with a secondary Retry button | A plain sentence such as "Couldn't load projects." and a Retry button. |
| Empty | wave-400 text, centred, in a dashed wave-700 box | A helpful sentence, such as "No projects yet. Check back soon." |

Rules:
- Never show a blank area while loading.
- A 404 from the profile means "not set up yet", shown as an empty state, not an error.
- Retry calls the failed request again, and the button is focusable.

### 6.7 Toasts

- Use React Toastify, positioned bottom-right, with the dark theme.
- Success toasts use the API message when available, for example "Thanks! I'll get back to you soon."
- Error toasts show the API message, or a fallback such as "Could not send your message. Please try again."
- Toasts auto-close after about 3 seconds, and errors may stay longer.
- Never use a toast as the only place an error appears. Form errors also appear beside the field.

### 6.8 Images

- Every image has an alt attribute. Use a meaningful description, or alt="" if the image is decorative.
- Project and profile images declare width and height, or use an aspect-ratio class, to prevent layout shift.
- Images load lazily below the first screen (loading="lazy").
- A missing or broken image falls back to nothing, not to a broken icon.

---

## 7. Motion

### 7.1 Principles

- Motion explains change: it shows where something came from or that something has arrived. It does not decorate.
- Keep durations short: 200 to 500ms for most transitions.
- Use ease-out for entrances and ease-in for exits.

### 7.2 Standard patterns

| Pattern | Use | Settings |
|---|---|---|
| Fade and rise | Hero text, cards entering the view | opacity 0 to 1, y 16 to 0, 0.5s, stagger 0.05s between items |
| Hover lift | Cards | y to -4, 0.2s |
| Menu expand | Mobile navigation | height 0 to auto, opacity, 0.2s |

### 7.3 Reduced motion

- Every animated component reads useReducedMotion from Framer Motion.
- When reduced motion is on, skip the y offset and the hover lift. Keep opacity changes only if they are short, or remove them.
- Never rely on motion to convey information. The content must be understandable without it.

### 7.4 Performance

- Animate only transform and opacity. Do not animate layout properties that cause reflow.
- Use viewport={{ once: true }} for scroll-triggered entrances, so they do not replay.

---

## 8. Accessibility

### 8.1 Structure

- One h1 per page. Headings follow order.
- Landmarks: header (navigation), nav, main, footer.
- Skip link: add a "Skip to content" link as the first focusable element, visible on focus.
- Page titles: each page sets a unique document title through the page, for example "Projects | Pranshi Gupta".

### 8.2 Keyboard

- Every interactive element is reachable with Tab, in a logical order.
- Focus is always visible (the 2px wave-400 ring).
- Escape closes the mobile menu.
- Forms submit with Enter from a text input, and buttons work with Space and Enter.

### 8.3 Forms

- Every input has a label associated with it (the label wraps the input or uses htmlFor).
- Errors are linked to their input and announced with role="alert".
- Required fields are indicated in text.

### 8.4 Images and media

- See section 6.8 for alt text rules.
- Decorative icons have aria-hidden="true".

### 8.5 Targets

- Touch targets are at least 44 by 44 CSS pixels.

### 8.6 Testing checklist

Run this before each release:
- Tab through every page and confirm the order and focus.
- Use a screen reader on the contact form and confirm labels and errors are read.
- Check contrast on every new colour pair.
- Turn on reduced motion in the operating system and confirm animations stop.
- Run Lighthouse on Home and Projects. Target 90 or more for accessibility.

---

## 9. Content rules

- Use the owner's name in the page title and the footer.
- Dates use "Mon YYYY" format, for example "Jan 2022". Show "Present" for a current role.
- Descriptions are short: one to three sentences on cards. Full text appears on the detail page.
- Use sentence case for headings and buttons, for example "View projects", not "VIEW PROJECTS".
- Avoid jargon in headlines. Write the way you would speak to a recruiter.

---

## 10. File and code conventions

- Components live in src/components, grouped by area: layout, ui, projects.
- One component per file. Name the file after the component.
- Pages live in src/pages and map one-to-one to routes.
- API endpoints live in src/features/<name>/<name>Api.js and are injected into the base API.
- Use Tailwind classes directly. Extract a class string into a constant only when it repeats in three or more places, as inputClass does.
- Do not add inline colour values. Use the palette tokens.
- Components stay under about 150 lines.

---

## 11. Decisions log

Record every change to this document here, with the date and the reason.

| Date | Decision | Reason |
|---|---|---|
| 2026-12-04 | Dark theme is the default; light theme deferred | Keeps v1 scope small |
| 2026-12-04 | #D9534F added as the only error colour | The palette has no red, and errors need a distinct signal |
| 2026-12-04 | Cards are not links as a whole | Keyboard users need a clear single target |
| 2026-12-04 | Profile 404 is an empty state, not an error | The profile may not be set up yet |
