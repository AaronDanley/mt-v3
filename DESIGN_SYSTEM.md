# 🎨 Design System & Visual Guide

## Design Philosophy

The "My Movies List" application features a **dark, ultra-modern, and sleek** design inspired by premium streaming platforms and contemporary movie discovery interfaces. The design prioritizes visual hierarchy, smooth interactions, and an immersive movie-browsing experience.

## Color Palette

### Primary Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Background | `#0a0e27` | Main page background |
| Secondary Background | `#131829` | Cards, modals, components |
| Tertiary Background | `#1a1f3a` | Input fields, subtle backgrounds |
| Accent Red | `#e50914` | Buttons, highlights, interactive elements |
| Accent Red (Hover) | `#f50920` | Button hover states |

### Text Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Text | `#ffffff` | Main content, titles |
| Secondary Text | `#b3bcc4` | Supporting text, descriptions |
| Muted Text | `#6b7280` | Metadata, timestamps |

### System Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Success/Like | `#10b981` | Like button, positive actions |
| Danger/Dislike | `#ef4444` | Dislike button, removal actions |
| Border | `#2d3748` | Dividers, subtle borders |

## Typography

### Font Family
```
-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif
```
System fonts for optimal performance and native look.

### Font Sizes & Weights

| Component | Size | Weight | Usage |
|-----------|------|--------|-------|
| Main Logo | 1.5rem | 700 | Header branding |
| Modal Title | 1.5rem | 700 | Modal headings |
| Movie Title | 0.95rem | 700 | Card titles |
| Genre Tags | 0.8rem | 400 | Movie metadata |
| Button Text | 0.95rem | 600 | CTAs |
| Small Text | 0.85rem | 400 | Supporting info |
| Muted Text | 0.75rem | 400 | Timestamps, metadata |

## Design Patterns

### Spacing System
- Base unit: `0.5rem` (8px)
- Padding: `1rem`, `1.25rem`, `1.5rem`, `2rem`
- Gap: `0.5rem`, `1rem`, `1.5rem`, `2rem`
- Margin: `0.5rem`, `1rem`, `2rem`, `3rem`

### Border Radius
- Small: `0.375rem` - Subtle elements
- Medium: `0.5rem` - Cards, inputs, buttons
- Large: `1rem` - Modal containers

### Transitions
```css
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```
Smooth, responsive interactions for all hover and state changes.

## Component Design

### Header
- Sticky positioning for persistent navigation
- Glass morphism effect with `backdrop-filter: blur(10px)`
- Semi-transparent background with slight opacity
- Logo with gradient text effect
- Primary action button prominently placed

### Movie Cards
- **Normal State**: Subtle border, dark background
- **Hover State**: 
  - Lifts up with `translateY(-8px)`
  - Border changes to accent red
  - Box shadow appears
  - Poster scales up slightly
  - Gradient overlay appears

### Movie Grid
- Responsive auto-fill: `minmax(200px, 1fr)`
- Maintains 3:1 poster aspect ratio
- Gap: `2rem` for breathing room
- Adapts to screen size

### Modal / Search
- Full-screen overlay with dark blur background
- Centered modal with `max-width: 600px`
- Slide-up animation on open
- Fade-in for overlay
- Smooth close transitions

### Search Results
- Grid layout: `minmax(140px, 1fr)`
- Poster aspect ratio: 2:3 (standard movie poster)
- Hover effect: Scale and red border
- Click anywhere on card to select

### Buttons

#### Primary Button (Add Movie)
- Background: Accent red
- On hover: Lighter red + transform up
- Box shadow for depth
- Icon + text for clarity

#### Like/Dislike Buttons
- Outline style: Transparent with border
- Like: Green on hover/active
- Dislike: Red on hover/active
- Toggle states with visual feedback

#### Remove Button
- Subtle outline style
- Red on hover with solid background
- Compact sizing

## Animations

### Keyframes

#### Fade In
```css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
```
Used for: Modal overlays, transitions

#### Slide Up
```css
@keyframes slideUp {
    from {
        transform: translateY(30px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}
```
Used for: Modal content entry

#### Spin
```css
@keyframes spin {
    to { transform: rotate(360deg); }
}
```
Used for: Loading spinner

### Hover Effects
- Cards: `translateY(-8px)` with shadow
- Buttons: `translateY(-2px)` with enhanced shadow
- Logo: `translateX(-4px)` subtle shift
- Close button: `rotate(90deg)` icon rotation

## Responsive Design

### Breakpoints

| Screen Size | Strategy |
|-------------|----------|
| 1024px+ (Desktop) | Full layout, 3+ columns |
| 768px - 1024px (Tablet) | 2 columns, adjusted spacing |
| 480px - 768px (Mobile) | 2 columns, compact layout |
| < 480px (Small Mobile) | 1-2 columns, minimal spacing |

### Grid Adjustments
```css
/* Desktop */
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
gap: 2rem;

/* Tablet */
grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
gap: 1.5rem;

/* Mobile */
grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
gap: 1rem;
```

### Header Adjustments
- Desktop: Horizontal flex layout
- Mobile: Vertical flex layout with button full width

## Design Inspirations

### bcine.ru
- Dark theme with gradient backgrounds
- Large poster images with hover effects
- Clean, minimal typography
- Smooth transitions and animations

### cineby.at
- Modern card layout
- Genre tags and metadata presentation
- Interactive rating displays
- Responsive grid system

### netflix.com/browse/my-list
- "My List" watchlist interface
- Movie cards with poster focus
- Hover overlays and information
- Dark, immersive background

### flixer.su
- Sleek dark design
- Large, prominent posters
- Quick action buttons
- Smooth hover animations

## Accessibility Considerations

- High contrast text (white on dark)
- Clear focus states for keyboard navigation
- Semantic HTML structure
- ARIA labels where appropriate
- Touch-friendly button sizes (min 44px)
- Color not sole indicator (icons + text)

## Future Design Enhancements

- Dark/Light theme toggle
- Custom color scheme options
- Advanced animations on scroll
- Micro-interactions for user feedback
- Skeleton loading states
- Toast notifications for actions
- Drag & drop reordering
- Wishlist/priority indicators

## CSS Variables Reference

All colors use CSS custom properties for easy maintenance:

```css
:root {
    --primary-bg: #0a0e27;
    --secondary-bg: #131829;
    --tertiary-bg: #1a1f3a;
    --accent-color: #e50914;
    --text-primary: #ffffff;
    --text-secondary: #b3bcc4;
    --text-muted: #6b7280;
    --border-color: #2d3748;
    --success-color: #10b981;
    --danger-color: #ef4444;
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

To customize the design, simply update these variables!

---

This design system ensures a cohesive, modern, and user-friendly experience across all components and devices.
