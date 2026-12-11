# AGENTS.md: stationery shop website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a stationery shop or paper studio. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The interactive parts and what they set: `components/ui/NavBar.tsx` (`data-hidden` on the header, `aria-expanded` and `hidden` on the menu; classes `.nav__menu` `.menu` `.menu__close`), `components/ui/PaperTabs.tsx` (`aria-selected`, `tabIndex`, `hidden` on the panels, `data-active` on the photos; classes `.pa-tab` `.pa-detail` `.pa-stack`), `components/ui/VisitForm.tsx` (`hidden` on `.vi-status`).
- Selectors the scene scripts use: `.sh-row` (shelves), `.pr-stage` `.pr-row` `.pr-step` (press), `.vi-mark` (visit).
- `style={{ '--len': '11' }}` = characters in that display line, spaces included: `27 Ash Row,` is 11, `Edinburgh.` is 10, `Quire` is 5 (footer wordmark). Update the numbers when the text changes.
- The paper tabs, panels and photos are one array in `components/ui/PaperTabs.tsx`: add or remove a paper there and all three stay in step (ids `pa-tab-N` and `pa-panel-N` follow the order).
- When motion is on, the visit scene builds the lilac twin by copying the heading, so any change to the heading is copied too; do not add a second copy by hand.
- The shelves section pairs the five rows with the five photos by position, and the CSS animates rows and photos two to five by `:nth-of-type`: keep five of each, or add matching rules.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background, text on the ink panels), `--color-2` #151515 (text, the ink panels, hover fills), `--color-3` #6b6b6b (secondary text), `--color-4` #f3f3f3 (grey surfaces), `--color-5` #d7a6e5 (the only accent), `--color-6` #242424 (cards inside the dark panels), `--color-7` #e2e2e2 (hairlines), `--color-8` #a8a8a8 (muted text on the ink panels). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Visit the shop button in the nav (`components/ui/NavBar.tsx`): now `#visit`; the owner's target: keep, or the shop or directions page.
- See the shelves button and the Thursday evenings link in the opening: now `#shelves` and `#evenings`; the owner's online shop and events page.
- Ask us to hold one (arrivals), Start a print order (press): now `#visit`; the owner's reservation page and print order form.
- Choose Pocket, Choose Desk and Choose Studio (club): now `#visit`; the subscription checkout link of each tier.
- Book a place on the three evening cards: now `#visit`; the booking or ticket page of each workshop.
- Phone and email links in the faq, visit and footer sections: placeholder numbers; the owner's real phone number and email address.
- The form (`components/ui/VisitForm.tsx`, fields `name`, `email`, `topic`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Quire (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (22, Unsplash: opening 1, shelves 5, paper 4, arrivals 4, press 4, evenings 3, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and place: "began in 2014" on Leith Walk, "since 2014", the shop on Ash Row, Edinburgh EH7 0AA, "five minutes from the top of Leith Walk".
- Contacts and hours: phone 0131 000 0000, hello@quire.example, Tuesday to Saturday 10 to 6, Sunday 11 to 4, closed Mondays (visit, faq, menu, footer).
- Papers in the library: forty papers, four types with sizes, weights and prices, a Somerset mill, Florence marbling (paper).
- Shelf claims: forty bottled inks, card from 120 to 600 gsm, the paper in a drawer behind the counter.
- New arrivals: four products with prices, makers, cities and "In since" dates.
- Makers: "thirty-one makers" and ten named makers with places and crafts.
- Printing: a 1960s platen press, runs from fifty sheets, a proof within three working days, posting anywhere in the UK, most wedding orders between eighty and two hundred.
- Subscription: Pocket £12, Desk £24, Studio £45 a month, parcel posted on the first Friday, pause or cancel before the last Monday of the month, 10% off in the shop, a letterpress print each season.
- Workshops: three dated Thursday evenings at 6.30 pm with prices £35, £48 and £40, eight places, every material included, one evening a quarter for Studio members.
- Service promises: a tester for every pen, nib adjustment while you wait, a restorer in York, UK post in two to three working days and Europe in about a week, a reply within one working day.
- Company: "© 2026 Quire Stationers Ltd" (footer).

## Known limits
- Without scroll-driven animation support (Firefox today) and with reduced motion on, the page shows its finished layout with ordinary scrolling: the shelves plate shows only its last photo whichever row is in view and the shelf titles stay grey, the printing steps sit in a two-column grid (one column on phones) and the tiers lie flat. The nav hiding, the paper tabs and the hover fills still work.
- Counts fixed in CSS by `:nth-of-type` rules: five shelf rows with five photos and three evening cards; a sixth shelf or a fourth card would not move unless those rules get a new entry.
- The workshop cards show fixed dates in October 2026, already past; the arrival dates are fixed text too.
- The printing row is held on screen and slides sideways on all screen sizes, which feels long on a phone because the row is wide.
- Light grey text on white and the lilac accent on pale panels should be checked for contrast after any recolouring.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Quire left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #151515, `secondary` #6b6b6b, `neutral` #f3f3f3, `tertiary` or `accent-lilac` #d7a6e5, `ink-raised` #242424, `hairline` #e2e2e2, `caption-on-ink` #a8a8a8. Fonts: `font-stack-sans-headline`, `font-stack-sans-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Arrivals.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`, `.m-btn-4` (inside: `.m-btn__label`, `.m-btn__arrow`, `.m-btn-2__label`, `.m-btn-3__label`, `.m-btn-3__arrow`, `.m-btn-4__label`, `.m-btn-4__arrow`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
