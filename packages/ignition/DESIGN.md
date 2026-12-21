---
version: alpha
name: rocketicons-ignition
description: A quiet developer-docs look built on Tailwind's slate greys with a single sky-blue accent, dark mode by default, Inter for text, Quicksand for the wordmark and Fira Code for code, with a small launch-themed rocket logo whose flame pulses.
source: packages/ignition @ 8458ec6 (Tailwind CSS v4, CSS-first config in src/app/globals.css)

# Values are Tailwind v4 default-palette names exactly as written in globals.css
# (e.g. slate-900 = var(--color-slate-900)). No hex values are defined for them in this package.
colors:
  background: white            # --color-background, globals.css:23
  background-dark: slate-900   # --color-background-dark, :24
  primary: slate-900           # --color-primary, :25 (text/ink in light mode)
  primary-bright: slate-300    # :26
  primary-lighter: slate-400   # :27
  primary-light: slate-500     # :28
  primary-medium: slate-600    # :29
  primary-dark: slate-200      # :30 (ink used in dark mode, despite the name)
  primary-darken: slate-700    # :31
  on-primary: white            # :32
  surface: white               # :33
  surface-lighter: slate-50    # :34
  surface-border: slate-200    # :35
  surface-border-lighter: slate-400  # :36
  surface-light: slate-600     # :37
  surface-border-light: gray-200     # :38
  surface-medium: slate-700    # :39
  surface-border-medium: sky-900     # :40
  surface-dark: slate-800      # :41
  surface-border-dark: slate-900     # :42
  on-surface: slate-700        # :43
  on-surface-dark: slate-400   # :44
  secondary: sky-500           # :45 (the one accent: links, active state, CTAs)
  secondary-lighter: sky-400   # :46
  secondary-light: sky-800     # :47
  secondary-medium: sky-900    # :48
  secondary-dark: sky-950      # :49
  on-secondary: white          # :50
  on-secondary-lighter: sky-600  # :51
  logo-flame: "#38bdf8"        # components/logo.tsx:32
  logo-wordmark: "#333"        # components/logo.tsx:22 (white in dark mode)
  dark-overrides:              # .dark block, globals.css:126-141
    background: slate-900
    primary: slate-200
    on-primary: slate-900
    surface: slate-800
    surface-lighter: slate-700
    on-surface: slate-400
    surface-border: slate-700
    surface-border-light: slate-700
  code-tokens:                 # globals.css:406-506
    keyword: pink-400
    parameter: sky-300
    function-and-string: slate-50 / slate-100
    constant-and-punctuation: slate-300

typography:
  families:
    inter: { file: public/fonts/Inter-Medium.ttf, weight: 500, variable: --font-inter }        # layout.tsx:26-32; body default (layout.tsx:94)
    quicksand: { file: public/fonts/Quicksand-Regular.ttf, weight: 400, variable: --font-quicksand }  # layout.tsx:18-24; wordmark text
    monospace: { file: public/fonts/FiraCode-Regular.ttf, weight: 400, variable: --font-monospace }   # layout.tsx:10-16
  display-hero: { size: "text-2xl → xs:3xl → sm:4xl → md:5xl → lg:6xl", weight: extrabold, tracking: tight }  # globals.css:337
  page-title: { size: "text-2xl, md:text-4xl", weight: extrabold, tracking: tight }   # documentation/title.tsx:6
  eyebrow-h2: { size: "text-xs, xs:text-sm", lineHeight: "xs:leading-6", weight: semibold, color: secondary }  # title2.tsx:6
  h3: { size: "xs:text-lg", weight: semibold }      # title3.tsx:6
  h4-h5: { size: text-base, weight: semibold }      # title4.tsx:6, title5.tsx:6
  body: { size: "text-sm, lg:text-base", lineHeight: leading-6, weight: normal, color: "primary/70, dark: primary-lighter" }  # paragraph.tsx:51
  nav: { size: text-sm, lineHeight: leading-6, weight: semibold }   # main-nav/index.tsx:42
  code-inline: { size: "lg:text-[.9rem]/normal" }   # globals.css:391
  code-block: { size: "text-[0.65rem], xs:text-xs (html/js); text-xs md:text-sm (samples)" }  # globals.css:408,449; sample-code.tsx:12
  table-mono: { size: "text-[0.6rem], xs:text-[0.68rem], md:text-xs", lineHeight: leading-6 }  # table.tsx:37-40

layout:
  breakpoints: "xs 375px (globals.css:59) plus Tailwind defaults sm/md/lg/xl/2xl"
  page-max-width: max-w-screen-2xl   # [lang]/layout.tsx:128, header.tsx:26
  hero-max-width: max-w-5xl          # [lang]/page.tsx:41
  sidebar-width: lg:w-56             # sidebar-left.tsx:131
  header-height-offset: "calc(100vh - var(--spacing) * 16)"  # globals.css:562
  content-gap: lg:gap-3              # [lang]/layout.tsx:129
  doc-block-spacing: "mt-12 per section wrapper; mt-4 mb-8 for quote/grid blocks"  # wrapper.tsx:4, quote.tsx:4, grid-container.tsx:25

radii:
  most-used: [rounded-lg, rounded-xl]   # 23 uses each across src/app
  also: [rounded-md, rounded-full (badges, version pill), rounded]
  scrollbar: 5px                         # globals.css:173,178

shadows: [shadow-sm (search, CTA), shadow-lg (menus), shadow-xl, shadow-2xl, shadow-md]
borders:
  hairline: "border / border-b in surface-border; dark: surface-border/5 to /20 or ring-1 ring-surface/10"
  accent: "border-l-4 border-secondary (quote.tsx:4); border-b border-secondary (active tab, nav-as-list)"

motion:
  durations: [200ms (most hovers, 15 uses), 300ms (modal fade, custom animations), 500ms (header/colors), 700ms, 1000ms (theme fade-in)]
  easings: [ease-in-out (custom animations), ease-in (404 launch)]
  named-animations:
    delayed-appearing: "300ms ease-in-out forwards"   # globals.css:72
    delayed-hidden: "300ms ease-in-out forwards"      # :73
    flash-it: "300ms ease-in-out forwards"            # :74 (copy button press)
  tailwind-built-ins-used: [animate-pulse, animate-spin, animate-bounce, animate-ping]
  reduced-motion: none implemented (no motion-safe/motion-reduce or prefers-reduced-motion in this package)
---

# Rocketicons website (Ignition): design notes

## Overview
Ignition is the statically exported rocketicons.com docs and icon-browser site. Its look is a calm
developer-docs style: slate greys for text and surfaces, one sky-blue accent (`secondary`) for links,
active states and calls to action, generous dark mode (the default), and a faint 32px grid pattern
plus hero photos on the landing page. Personality comes from the rocket logo with its pulsing flame
and the launching rocket on the 404 page, not from colour. Styling is Tailwind v4 utilities in TSX;
there is no tailwind.config file. Tokens live in the `@theme` block of `src/app/globals.css`.

## Colour usage
- Use the semantic names (`primary`, `surface`, `secondary`, `on-*`), not raw palette names, for page
  chrome. The `.dark` block (globals.css:126-141) re-points several of them, so `bg-background` and
  `text-primary` already switch in dark mode. Many components still add explicit `dark:` variants too.
- Naming is "role + mode", not a lightness scale: `primary-dark` (slate-200) is the ink used on dark
  backgrounds, and `secondary-light` (sky-800) is darker than `secondary` (sky-500).
- `secondary` / `secondary-lighter` is the only accent. Hover usually moves one step: `secondary` to
  `secondary-lighter`, `primary-medium` to `primary`.
- Raw palette colours are used for specific content: indigo-600 / indigo-300 for values in the
  class tables (table.tsx), pink-400 and sky-300 for code tokens, slate-* in the logo, scrollbars and
  the collapsed sidebar.
- The colour docs page builds `icon-<colour>-<shade>` classes at runtime, so globals.css:9-11
  force-includes the whole palette with `@source inline`. Keep that list if palettes change.

## Typography
- Body text is Inter (only the Medium 500 file is shipped), set on `<body>` via `font-inter`.
- The "rocketicons" wordmark is Quicksand: "rocket" regular, "icons" semibold
  (rocketicons-text.tsx:6-7). The language picker heading also uses Quicksand.
- Code uses Fira Code (`--font-monospace`) for line numbers; the code-block package and tables use
  `font-mono`.
- Headings are heavy and tight (extrabold, `tracking-tight`); sub-headings are semibold;
  body copy is `text-sm leading-6`, growing to `text-base` at `lg`.
- Copy voice and wording rules are in `CONTENT_STYLE.md` (upbeat, concise, technically exact).

## Layout and spacing
- Root layout: fixed header on mobile, static from `lg`; a `lg:w-56` left sidebar; content column
  that scrolls inside `.content-area` (height `100vh` minus header) on desktop.
- Page width caps at `max-w-screen-2xl`; the hero at `max-w-5xl`.
- Extra breakpoint `xs` (375px) is used widely (in 28 files under src/app) for small-phone tuning.
- Doc blocks: sections are wrapped with `mt-12`; quotes, previews and grids use `mt-4 mb-8`.
- Tailwind's default spacing scale is used; no custom spacing tokens exist.

## Components
- **Buttons** — `components/button.tsx` is an unstyled `type="button"` wrapper.
  `action-button.tsx`: small filled pill, `bg-secondary text-on-secondary hover:bg-secondary-lighter
  py-1 px-2 text-xs font-semibold rounded-lg`, flashes on copy (`animate-flash-it`), label swaps to
  "copied" for 2 s. Landing CTA (`[lang]/page.tsx:45`): `h-10 xs:h-12 px-6 rounded-lg font-semibold`,
  `bg-primary` in light, `bg-secondary` in dark. Root language page (`app/page.tsx:37-43`): one filled
  secondary button and one outlined `border-surface-medium` button.
- **Inputs / search** — Desktop trigger `search.tsx:33`: `h-12 w-72 rounded-lg ring-1 ring-primary/10
  shadow-sm`, shows a ⌘K hint. Opens a modal (`search-algolia.tsx`) with a `max-w-2xl rounded-lg`
  panel and a borderless `h-14` input row (`search-box.tsx`).
- **Badges** — `documentation/badge.tsx`: `rounded-full py-1 px-3 text-xs font-medium`,
  `bg-secondary-lighter/10`. Version pill in `header.tsx:19` follows the same shape.
- **Cards / blocks** — Icon collection items (`icons/li-container.tsx`): `rounded-xl`, light border
  or dark `ring-1 ring-inset ring-surface/10 bg-surface-dark`. Previews (`grid-container.tsx`):
  `rounded-xl bg-surface-lighter` over the grid pattern. Quotes (`quote.tsx`): left `border-l-4
  border-secondary`, `rounded-r-lg`. Floating panels (`float-block.tsx`): `rounded-xl bg-background/85`.
- **Tables** — `components/table.tsx`: sticky header, `border-b border-surface-border` rows, mono
  class names in `secondary`, values in indigo; long tables collapse to `h-96` with a CSS-only
  "show all" checkbox (globals.css:360-388).
- **Dialogs / menus** — All modals go through `modal-context.tsx`: one fixed overlay, Escape and a
  click on the backdrop close everything, the page behind blurs and fades to 50%. Mobile menu
  (`main-nav-as-menu.tsx`) is a `w-64 rounded-lg shadow-lg` card top-right; theme menu
  (`theme/theme-selector.tsx`) is a `w-36 rounded-lg shadow-lg` dropdown.
- **Navigation** — Header (`header.tsx`): logo, version pill, nav links `text-sm font-semibold`,
  hover `text-secondary`; theme selector and GitHub icon after an `border-l` divider. Sidebar
  (`sidebar/sidebar-left.tsx`): left-border list; the current page gets `border-sky-500 text-sky-500`
  through the `current-url-[…]` utility (ignition-plugin.js:28-44). Section tabs
  (`section-title.tsx`): selected tab is bold, `text-secondary`, `border-secondary` underline.
- **Icons** — Sized and coloured with the rocketicons Tailwind plugin (`icon-<colour>-<size>`,
  e.g. `icon-secondary-xl`), loaded by `@plugin "rocketicons/tailwind"`.
- **Custom variants** — `ignition-plugin.js` adds context variants (`docked:`, `hero:`,
  `landingpage:`, `section:`, `icon-info-area:` …) so one component restyles itself by placement.

## Motion
- Default transitions are 200ms (hover colour changes); theme fade-in 1000ms; modal fade 300ms.
- Custom keyframes: `delayed-appearing`, `delayed-hidden`, `flash` (all 300ms ease-in-out).
- Always-on animation: the logo flame (`animate-pulse`, logo.tsx:34), the 404 rocket flame flicker
  (infinite, globals.css:300-303), loading skeletons (`animate-pulse`), spinners (`animate-spin`),
  and the resize-hint arrow on resizable previews (`animate-bounce`, grid-container.tsx:39).
- Reduced motion: no policy in code yet.

## Accessibility already in place
- Icon-only buttons carry `aria-label` from the locale files (search, menu, close menu, theme, home).
- Theme menus set `aria-expanded`; the logo SVG has `role="img"` and `aria-label`.
- Escape closes modals and the mobile theme menu; ⌘K opens search.
- Visible focus rings on the main CTAs and search trigger: `focus:ring-2` with `ring-secondary` or
  `ring-sky-500` and a 2px offset, after `focus:outline-none`.
- Theme preference is applied before hydration by an inline script (layout.tsx:70-89) to avoid a
  flash; "system" follows `prefers-color-scheme`.

## Do / Don't (as stated in code and docs)
- Do keep base rules inside `@layer base` so utilities like `bg-background` can win (globals.css:143-146).
- Do use the semantic colour variables; the `.dark` overrides exist so `dark:` duplicates are optional
  (globals.css:120-125).
- Do keep the `@source inline` palette list for the runtime colour previews (globals.css:6-11).
- Do keep dark mode class-based on `<html>` (`.dark`), defaulting to dark (layout.tsx:70-72).
- Do preserve the existing UI and reuse existing MDX components for ordinary copy instead of new
  presentation (README.md "Content principles"; CONTENT_STYLE.md "Guardrails").
- Don't add `addComponents` or complex utilities to the plugin; v4 keeps them as plain CSS in
  globals.css (ignition-plugin.js:7-9).

## Known inconsistencies
1. Fonts: only Inter 500, Quicksand 400 and Fira Code 400 files are loaded, but the UI asks for
   light, normal, semibold, bold and extrabold weights (e.g. hero `font-extrabold`, wordmark
   "icons" `font-semibold`), so the browser synthesises or substitutes them.
2. Two monospace stacks: `font-monospace` (Fira Code) in line numbers vs Tailwind `font-mono`
   in tables and previews; `font-sans` (system stack) on the ⌘K hints vs `font-inter` elsewhere.
3. Colour names do not follow lightness: `primary-dark` is lighter than `primary-bright`,
   `secondary-light` is darker than `secondary`, `surface-light` is darker than `surface`.
4. Active/accent colour is written three ways: `secondary`, raw `sky-500` (ignition-plugin.js:31,
   search focus ring), and `#38bdf8` (logo flame); `surface-border-light` maps to `gray-200` while
   every other neutral is `slate`.
5. Classes with no matching utility: `dark:highlight-background/5` (search, menus, playground),
   `dark:highlight-surface/20` (landing CTA), `text-on-surface-light/70` (build-info.tsx:21; no
   `on-surface-light` token), `dark:on-surface-dark` missing its `icon-` prefix
   (theme-selector.tsx:26), `flexitems-center` typo (theme-selector.tsx:52), `text-normal`
   (section-title.tsx:12).
6. Background is set three ways at once: `@layer base` html/body colours, `bg-background
   dark:bg-background-dark` on `<body>`, and the `.dark` variable override.
7. Unused tokens: `--foreground-rgb`, `--background-start-rgb`, `--background-end-rgb`,
   `bg-gradient-radial`, `bg-gradient-conic` are defined but not referenced.
8. Focus styles only exist on a few elements (CTAs, search trigger); nav links, sidebar links,
   tabs and menu items rely on browser defaults, and the backdrop `div role="button"` has none.
9. `site.webmanifest` sets `theme_color`/`background_color` to `#ffffff` while the site defaults
   to dark; the `<meta name="theme-color">` is set from CSS variables at runtime instead.
10. Radii mix `rounded-lg` and `rounded-xl` for similar cards and panels; there is no stated rule.

## Sources
- packages/ignition/src/app/globals.css (theme, dark overrides, base/components/utilities layers)
- packages/ignition/ignition-plugin.js (custom variants, current-url utilities)
- packages/ignition/postcss.config.js (Tailwind v4 via @tailwindcss/postcss)
- packages/ignition/src/app/layout.tsx, [lang]/layout.tsx, [lang]/(content)/layout.tsx, page.tsx, [lang]/page.tsx
- packages/ignition/src/app/components/: button.tsx, action-button.tsx, link-button.tsx, header.tsx,
  footer.tsx, logo.tsx, rocketicons-text.tsx, modal-context.tsx, table.tsx, home-code-preview.tsx,
  theme-color.tsx, main-nav/*, theme/*, search/search.tsx, search-box.tsx, search-algolia.tsx,
  svg-hit.tsx, sidebar/*, icons/li-container.tsx, icons/float-block.tsx, documentation/*
- packages/ignition/src/app/hooks/use-tailwind-theme.ts, use-theme-handler.ts
- packages/ignition/public/site.webmanifest, public/fonts/
- packages/ignition/README.md, CONTENT_STYLE.md
