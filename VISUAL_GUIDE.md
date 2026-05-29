# Baby Needs - Visual Design Guide

## 🎨 Design Philosophy
**Ultra-Premium Luxury E-Commerce** targeting affluent parents who want the absolute best for their babies.

## 🌈 Color System

```
Primary (Amber/Gold)        Secondary (Teal)           Accent (Orange)
#B8860B / oklch(0.55...)   #589FB2 / oklch(0.68...)  #D8A04E / oklch(0.60...)

Used for:                   Used for:                  Used for:
- CTAs & Buttons           - Trust & Calm            - Highlights
- Links & Accents          - Badges                  - Complementary
- Primary Elements         - Secondary Actions      - Visual Interest
```

## 📐 Spacing Scale
```
xs   = 4px
sm   = 8px
md   = 16px
lg   = 24px
xl   = 32px
2xl  = 48px
3xl  = 64px
```

## 🔤 Typography

**Headings**: Serif Font (Premium, Elegant)
- h1: 48px - 72px bold
- h2: 36px - 48px bold
- h3: 28px - 32px bold
- h4: 20px - 24px semibold

**Body**: Sans-serif (Geist)
- Paragraph: 16px regular
- Small: 14px regular
- Tiny: 12px regular

## 📱 Responsive Breakpoints

```
Mobile      Tablet        Desktop
<768px      768px-1024px  >1024px

Single Col  2 Columns     Multi-Column
Full-Width  Optimized     Full Features
Touch-Safe  Responsive    Grid Layouts
```

## 🧩 Key Components

### Header
- Fixed sticky positioning
- Premium gradient logo
- Smooth navigation with animation
- Cart counter
- User menu
- Mobile hamburger

### Footer
- Newsletter signup
- 5-column information
- Social links
- Payment methods
- Trust badges
- Contact info

### Product Card
- Image with hover zoom
- Title & description
- Star rating
- Price display
- Discount badge
- Add to cart

### Hero Section
- Full-height background
- Image overlay
- Premium typography
- CTA buttons
- Trust metrics
- Semi-transparent layer

## 🎯 Color Applications

**White Space**
- Background: `oklch(0.98 0.005 55)` - Near white, very subtle warmth

**Text**
- Primary Foreground: `oklch(0.15 0.04 280)` - Deep, readable
- Secondary/Muted: `oklch(0.55 0.05 280)` - Lighter for secondary text

**Interactive Elements**
- Primary Button: Gradient from Primary to Accent
- Secondary Button: Outlined with primary border
- Hover: Increased shadow, color shift

**Borders & Dividers**
- Border Color: `oklch(0.94 0.015 55)` - Very subtle
- Shadow: Subtle depth (box-shadow: 0 4px 12px rgba(0,0,0,0.08))

## 🔄 Interaction Patterns

### Navigation Hover
```
Default:  Text color foreground
Hover:    Text color primary + animated underline
Animation: Smooth 300ms ease
```

### Button Hover
```
Primary Button:
- Default:  Gradient background
- Hover:    Enhanced shadow + opacity change
- Active:   Slightly pressed appearance

Secondary Button:
- Default:  Transparent with border
- Hover:    Light background tint
- Active:   Filled appearance
```

### Product Card Hover
```
Image:   Scale 1.05 with smooth transition
Shadow:  Increased shadow depth
Overall: Lift effect with z-index change
```

## 📸 Image Guidelines

### Hero Image
- Aspect Ratio: 16:9 or full-screen
- Size: 1920x1080px minimum
- Style: Luxury flatlay, professional
- Overlay: Semi-transparent dark (40% opacity)

### Product Images
- Aspect Ratio: 1:1 (Square)
- Size: 400x400px minimum
- Style: Clean, minimal background
- Lighting: Professional studio lighting

### Category Images
- Style: Consistent with product images
- Colors: Harmonize with brand palette
- Quality: High-resolution, sharp

## ✨ Premium Details

1. **Subtle Gradients**
   - Backgrounds: Very subtle color shifts
   - Buttons: Smooth primary to accent gradients
   - Never: Bold or clashing gradients

2. **Generous Whitespace**
   - Section padding: 64px to 96px
   - Element spacing: 24px to 32px
   - Card padding: 24px minimum

3. **Soft Borders**
   - Radius: 12px to 14px
   - Width: 1px typically
   - Color: Very light, subtle

4. **Depth & Shadow**
   - Small cards: 0 2px 8px rgba(0,0,0,0.06)
   - Medium cards: 0 4px 12px rgba(0,0,0,0.08)
   - Large cards: 0 8px 24px rgba(0,0,0,0.10)
   - Hover: Increase by 2-3 levels

5. **Typography Hierarchy**
   - Serif for headlines (premium feel)
   - Sans-serif for body (readability)
   - Generous line-height (1.6 for body)
   - Clear contrast ratios (WCAG AA)

## 🚀 Performance Optimization

- **Images**: Optimized, modern formats (WebP when possible)
- **CSS**: Minimal, utility-first approach
- **Animations**: GPU-accelerated (transform, opacity only)
- **Loading**: Lazy loading for images below fold

## ♿ Accessibility

- **Color Contrast**: WCAG AA compliant
- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: On interactive elements
- **Focus States**: Clear visual indicators
- **Mobile**: Touch-friendly (48px minimum)

## 🎭 Design Tokens to Remember

```css
/* Premium Colors */
--primary: oklch(0.55 0.25 40);      /* Sophisticated gold */
--accent: oklch(0.60 0.22 45);       /* Warm orange */
--secondary: oklch(0.68 0.2 180);    /* Calm teal */

/* Neutrals */
--background: oklch(0.98 0.005 55);  /* Near white */
--foreground: oklch(0.15 0.04 280);  /* Deep charcoal */
--muted: oklch(0.90 0.02 55);        /* Light gray */

/* Spacing */
--radius: 0.875rem;                  /* Soft corners */
--padding-lg: 96px;                  /* Generous spacing */
--gap-md: 24px;                      /* Element spacing */

/* Shadows */
--shadow-sm: 0 2px 8px rgba(0,0,0,0.06);
--shadow-md: 0 4px 12px rgba(0,0,0,0.08);
--shadow-lg: 0 8px 24px rgba(0,0,0,0.10);
```

---

**Updated**: May 2026
**Status**: Premium Design System Complete
**Version**: 1.0 - Ultra Luxury Edition
