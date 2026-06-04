---
name: Reliant Structure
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
  on-surface-variant: '#40474f'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#717881'
  outline-variant: '#c0c7d1'
  surface-tint: '#00639a'
  primary: '#004c78'
  on-primary: '#ffffff'
  primary-container: '#00659d'
  on-primary-container: '#c0dfff'
  inverse-primary: '#96ccff'
  secondary: '#9d4400'
  on-secondary: '#ffffff'
  secondary-container: '#fd7b25'
  on-secondary-container: '#5f2600'
  tertiary: '#494848'
  on-tertiary: '#ffffff'
  tertiary-container: '#616060'
  on-tertiary-container: '#dddbdb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cee5ff'
  primary-fixed-dim: '#96ccff'
  on-primary-fixed: '#001d32'
  on-primary-fixed-variant: '#004a75'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb68f'
  on-secondary-fixed: '#331100'
  on-secondary-fixed-variant: '#773200'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474746'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  trust-blue-dark: '#004B75'
  safety-orange-muted: '#E06B1F'
  surface-white: '#FFFFFF'
  text-onyx: '#1A1A1A'
typography:
  display-lg:
    fontFamily: Rubik
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Rubik
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Rubik
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Rubik
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Rubik
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Rubik
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Rubik
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base-unit: 8px
  margin-mobile: 16px
  margin-desktop: 64px
  gutter: 24px
  container-max-width: 1280px
---

## Brand & Style

The design system is engineered to project expertise, durability, and unwavering reliability. Target audiences include homeowners and commercial property managers who prioritize structural integrity and professional accountability. 

The design style is **Corporate Modern** with a focus on high-density information and clear navigational paths. It utilizes a structured grid, purposeful whitespace, and a high-contrast color application to ensure that safety and trust are the primary emotional takeaways. The aesthetic avoids unnecessary decoration, favoring functional clarity and a "blueprint" precision that mirrors the technical nature of roofing and restoration.

## Colors

The palette is anchored by a deep "Trust Blue" (`#00659D`), representing stability and industrial competence. This is paired with a high-contrast "Safety Orange" (`#FE7C26`) reserved strictly for primary calls-to-action (CTAs) and urgent status indicators, ensuring they are immediately visible against the professional blue.

Neutral tones leverage a very light gray (`#F0F0F0`) for sectional backgrounds to reduce eye strain and provide subtle depth, while `#2A2A2A` serves as the primary text color to ensure WCAG AAA compliance on light backgrounds. Use `surface-white` for primary content containers to maintain a sense of cleanliness and modern precision.

## Typography

The design system exclusively utilizes **Rubik** to achieve a balance between a friendly, approachable atmosphere and a sturdy, geometric foundation. The slightly rounded corners of the glyphs prevent the professional tone from feeling cold or inaccessible.

**Hierarchy Rules:**
- **Display and Headlines:** Use Bold (700) or SemiBold (600) weights with tighter letter spacing for impact.
- **Body Text:** Keep to a 16px minimum for standard reading; use 18px for introductory paragraphs.
- **Labels:** Utilize the Medium (500) weight for interactive elements and Uppercase for small metadata labels to maintain distinct visual compartmentalization.

## Layout & Spacing

This design system follows a **Fixed Grid** model for desktop, centered within a 1280px container, and a fluid 4-column model for mobile. All spacing—margins, padding, and gaps—is derived from a strictly enforced 8px (0.5rem) base unit.

**Breakpoints:**
- **Mobile (up to 767px):** 4 columns, 16px outer margins, 16px gutters.
- **Tablet (768px - 1023px):** 8 columns, 32px outer margins, 24px gutters.
- **Desktop (1024px+):** 12 columns, 64px outer margins, 24px gutters.

Use generous vertical padding (80px–120px) between major landing sections to signify distinct topical shifts and allow the high-quality imagery of roofing projects to breathe.

## Elevation & Depth

To convey a sense of "foundation" and "solidity," this design system uses **Tonal Layers** supplemented by **Ambient Shadows**.

1.  **Level 0 (Base):** Neutral Gray (`#F0F0F0`) for background sections.
2.  **Level 1 (Surface):** White (`#FFFFFF`) for cards and content blocks. These use a very soft, diffused shadow (0px 4px 20px rgba(0, 0, 0, 0.05)) to suggest they are resting gently on the base.
3.  **Level 2 (Interactive/Floating):** For active states, navigation bars, or modals, use a more pronounced shadow (0px 8px 30px rgba(0, 0, 0, 0.12)) to bring them closer to the user.

Avoid blurs or frosted effects; depth must feel structural and permanent, not ephemeral.

## Shapes

The shape language is defined as **Soft** (Corner Radius: 4px). This subtle rounding maintains a professional "industrial" feel while making the interface feel modern and safe. 

- **Small Components:** Checkboxes and small tags use a 2px radius.
- **Standard Components:** Buttons, input fields, and standard cards use a 4px radius.
- **Large Containers:** Hero sections or large image containers may use up to an 8px (rounded-lg) radius to soften the visual impact of high-contrast photography.

## Components

### Buttons
- **Primary:** Background `primary_color_hex`, Text `surface-white`. Sharp edges or 4px radius. High-emphasis.
- **CTA:** Background `secondary_color_hex`, Text `surface-white`. Reserved for "Get a Quote" or "Emergency Repair."
- **Secondary:** Outlined `primary_color_hex` with 2px border.

### Input Fields
- Use a white background with a 1px border of `neutral_color_hex`. 
- Active state: 2px border of `primary_color_hex`.
- Labels should always be visible above the field in `label-md` style.

### Cards
- Use for service offerings (e.g., Roof Inspection, Shingle Replacement). 
- White background, 4px radius, subtle Level 1 shadow. 
- Top-aligned high-resolution imagery.

### Chips/Tags
- Small, uppercase text (`label-sm`).
- Low-saturation background colors derived from `primary` or `secondary` (e.g., 10% opacity) to denote status or service categories without competing with buttons.

### Lists
- Use custom checkmark icons in `primary_color_hex` for feature lists to reinforce the "Expertise" brand pillar.