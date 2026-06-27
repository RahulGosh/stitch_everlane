---
name: Ethical Minimalist Luxury
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e1dfdf'
  on-secondary-container: '#626263'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e4e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  off-white: '#F2F2F2'
  warm-grey: '#E5E5E5'
  sale-red: '#D62127'
  canvas-bg: '#FFFFFF'
typography:
  display-xl:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.08em
  price-tag:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1'
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.2'
spacing:
  container-max: 1280px
  gutter: 1.5rem
  margin-mobile: 1rem
  margin-desktop: 2.5rem
  section-gap: 5rem
---

## Brand & Style
The design system embodies a "Radical Transparency" ethos, blending high-end luxury with approachable, ethical commerce. The visual narrative is built on a foundation of extreme minimalism, utilizing expansive whitespace to create a sense of calm and premium quality. It targets an intentional consumer who values longevity over trends.

The style is **Minimalist with an Editorial lean**. It avoids decorative flourishes in favor of structural clarity, high-quality photography, and a sophisticated typographic rhythm. The interface acts as a silent gallery frame, ensuring that the product and the story behind it remain the central focus.

## Colors
The palette is strictly neutral to support a wide range of product photography. 

- **Primary & UI Elements:** Deep black is used for critical text, borders, and primary CTA buttons to provide maximum contrast against the white canvas.
- **Surface & Backgrounds:** Pure white is the primary background, while off-white and warm-grey are used for secondary content blocks (like "Transparent Pricing" sections) to provide subtle visual separation without breaking the minimalist flow.
- **Functional Accents:** A specific "sale-red" is reserved exclusively for discount labels and urgency markers, ensuring they stand out against the otherwise monochromatic interface.

## Typography
The typographic system pairs a modern, utilitarian sans-serif with a sophisticated, readable serif.

- **Literata:** Used for high-level editorial storytelling, product names, and section headings to evoke a "magazine" feel.
- **Inter:** Used for all functional UI, navigation, pricing, and product details. Its neutrality balances the personality of the serif.
- **Hierarchy:** High contrast in size and weight is used to guide the eye. Uppercase labels with generous tracking are used for secondary categories or utility links (e.g., "WOMEN", "MEN").

## Layout & Spacing
The system utilizes a **12-column fixed-width grid** for desktop, centering the content within a maximum width of 1280px. 

- **Grid Logic:** Product listings default to a 3-column or 4-column grid. Editorial "stories" often break the grid with asymmetrical 2-column layouts (image/text split).
- **Whitespace:** Large vertical gaps (80px+) are used between major sections to prevent visual fatigue and emphasize the premium nature of each category.
- **Mobile Adaptation:** On mobile, the grid collapses to 1 or 2 columns. Margins shrink to 16px to maximize image real estate.

## Elevation & Depth
Depth is created through **Tonal Layering** rather than shadows. 

- **Flat Aesthetic:** Elements sit on the same plane. Hierarchy is established via bold borders (1px black) or shifts in background color (White to Light Grey).
- **Overlays:** Mega-menus and search bars use a pure white background with a sharp 1px bottom border. No drop shadows are used, maintaining a crisp, architectural feel.
- **Interactivity:** Hover states often involve subtle image scaling or color shifts in swatches, rather than "lifting" components off the page.

## Shapes
The design system uses a strictly **Sharp (0px)** shape language. All buttons, input fields, product cards, and image containers feature 90-degree corners. This reinforces the architectural, structured, and modern aesthetic of the brand.

## Components

- **Buttons:** Primary buttons are solid black rectangles with white centered text (Inter, All Caps). Secondary buttons are ghost-style with a 1px black border.
- **Product Cards:** Minimalist frames. Title and price sit below the image in Inter 14px. Color swatches are presented as small circles (8px) with a 1px border when active.
- **Mega-Navigation:** Full-width white dropdowns. Columns are organized by "Highlights" (Left) and "Featured Shops" (Center/Right) with embedded editorial imagery to bridge navigation and inspiration.
- **Input Fields:** Bottom-border only or 1px full-stroke rectangles. Labels are tiny (11px) and sit outside or as placeholder text.
- **Chips/Badges:** Small, rectangular tags (e.g., "ORGANIC COTTON") using 11px uppercase Inter, typically placed at the bottom of product images or description blocks.
- **Progress Bars:** Thin, high-contrast lines used for review summaries or stock levels.