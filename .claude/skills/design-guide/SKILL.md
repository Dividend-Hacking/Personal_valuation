---
name: design-guide
description: Ensures every UI component and interface looks modern, professional, and polished. Use when building any UI element including buttons, forms, cards, layouts, dashboards, or complete web applications. Applies clean design principles with proper spacing, typography, colors, and interaction states.
---

# Design Guide

This skill provides comprehensive design principles and patterns to ensure every UI you build looks modern, professional, and polished.

## Core Design Principles

### 1. Clean and Minimal Aesthetic
- Embrace white space - don't cram elements together
- Each component should breathe
- Remove unnecessary decorative elements
- If it doesn't serve a purpose, remove it

### 2. Neutral Color Palette
- **Base colors**: Use grays (#F9FAFB, #F3F4F6, #E5E7EB, #D1D5DB) and off-whites
- **Text colors**: Near-black (#111827, #1F2937) for primary text, mid-gray (#6B7280) for secondary
- **Accent color**: Choose ONE accent color and use it sparingly for CTAs, links, and important highlights
- **Never use**: Generic purple/blue gradients, rainbow gradients, or multiple competing accent colors

### 3. Spacing System (8px Grid)
Use only these spacing values for consistency:
- 8px - Tight spacing (between related items)
- 16px - Default spacing (most common use)
- 24px - Medium spacing (between sections)
- 32px - Large spacing (major sections)
- 48px - Extra large spacing (page sections)
- 64px - Maximum spacing (major layout divisions)

### 4. Typography Hierarchy
- **Body text**: Minimum 16px, never smaller
- **Scale**: Use a clear hierarchy (12px, 14px, 16px, 18px, 24px, 32px, 48px)
- **Font limit**: Maximum 2 fonts (one for headings, one for body, or same for both)
- **Line height**: 1.5 for body text, 1.2-1.3 for headings
- **Font weight**: Use weight to create hierarchy (400 for body, 500-600 for emphasis, 700 for headings)

### 5. Shadows and Depth
- Use subtle shadows, not heavy or overdone
- Shadow scale:
  - `box-shadow: 0 1px 2px rgba(0,0,0,0.05)` - Subtle lift
  - `box-shadow: 0 1px 3px rgba(0,0,0,0.1)` - Small elevation
  - `box-shadow: 0 4px 6px rgba(0,0,0,0.07)` - Medium elevation
  - `box-shadow: 0 10px 15px rgba(0,0,0,0.1)` - High elevation
- Never exceed 0.15 alpha on shadows

### 6. Border Radius
- Be selective - not everything needs to be rounded
- Standard values: 4px (subtle), 8px (default), 12px (prominent), 16px (large elements)
- Buttons: 6-8px
- Cards: 8-12px
- Inputs: 6-8px
- Images/avatars: 50% for circles, 8px for rounded rectangles

### 7. Interactive States
Every interactive element MUST have clear states:
- **Default**: Base appearance
- **Hover**: Subtle change (darken by 5-10%, slight shadow increase, or scale 1.02)
- **Active/pressed**: More pronounced (darken by 10-15%, shadow decrease)
- **Disabled**: Reduced opacity (0.5-0.6), cursor: not-allowed
- **Focus**: Visible outline (2-3px accent color at 40% opacity)

### 8. Mobile-First Approach
- Design for mobile screens first (320px+)
- Scale up to tablet (768px+) and desktop (1024px+)
- Touch targets minimum 44x44px
- Stack vertically on mobile, expand horizontally on desktop

## Component Patterns

### Buttons

**Good button design:**
```css
.button {
  padding: 12px 24px; /* 8px grid */
  font-size: 16px;
  font-weight: 500;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.button-primary {
  background: #2563eb; /* accent color */
  color: white;
}

.button-primary:hover {
  background: #1d4ed8;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.button-primary:active {
  background: #1e40af;
  transform: translateY(1px);
}
```

**Avoid:**
- Gradient backgrounds
- Heavy shadows
- Overly rounded corners (>16px on normal buttons)
- Tiny padding (<8px)

### Cards

**Good card design:**
```css
.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #E5E7EB; /* subtle border */
  /* OR use shadow, not both: */
  /* box-shadow: 0 4px 6px rgba(0,0,0,0.07); */
}
```

**Avoid:**
- Both heavy borders AND heavy shadows
- Overly complex nested cards
- Inconsistent padding

### Forms

**Good form design:**
```css
.form-group {
  margin-bottom: 24px; /* consistent spacing */
}

.label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
}

.input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #D1D5DB;
  border-radius: 8px;
  transition: border-color 0.15s ease;
}

.input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input.error {
  border-color: #DC2626;
}

.error-message {
  color: #DC2626;
  font-size: 14px;
  margin-top: 8px;
}
```

**Key form principles:**
- Labels above inputs, not placeholder-only
- Clear error states with messages
- Proper spacing between fields (16-24px)
- Focus states are essential for accessibility

## Color Selection Guide

### Choosing Your Accent Color
Pick ONE of these (or similar) as your primary accent:
- Blue: #2563EB (professional, trustworthy)
- Green: #059669 (success, growth)
- Purple: #7C3AED (creative, modern) - but NOT as gradients
- Red: #DC2626 (urgent, important)
- Teal: #0D9488 (calm, balanced)

### Generating Your Palette
For your chosen accent color, create shades:
- Lightest (backgrounds): 95% lighter
- Light (hovers): 20% lighter
- Base: Your chosen color
- Dark (active): 15% darker
- Darkest (text): 30% darker

### Neutral Grays
Always include these in your palette:
- Near-black: #111827 (primary text)
- Dark gray: #374151 (secondary text)
- Mid gray: #6B7280 (tertiary text, icons)
- Light gray: #D1D5DB (borders)
- Lighter gray: #F3F4F6 (backgrounds)
- Off-white: #F9FAFB (subtle backgrounds)

## Anti-Patterns to Avoid

### ❌ Don't Do This:
- Rainbow gradients on every element
- Text below 16px (except for labels/captions at 14px minimum)
- Spacing values that don't align to 8px grid (e.g., 13px, 27px)
- Every element a different color
- Heavy drop shadows everywhere
- Elements touching edges with no padding
- Inconsistent border radius (some 4px, some 20px, some 50% randomly)
- Buttons with no hover states
- Form inputs with no focus indicators

### ✅ Do This Instead:
- Solid colors with subtle transitions
- 16px minimum for body text, 14px for UI labels
- Stick to 8, 16, 24, 32, 48, 64px spacing
- One accent color used consistently
- Subtle shadows only where needed
- Generous white space (24-32px margins)
- Consistent border radius system (4, 8, 12px)
- Clear hover, active, focus states on all interactive elements
- Visible focus indicators for accessibility

## Quick Reference Checklist

When building any UI component, verify these requirements:
- [ ] Spacing uses 8px grid system
- [ ] Text is minimum 16px for body content
- [ ] Only one accent color used
- [ ] No gradient backgrounds
- [ ] Interactive states defined (hover, active, focus, disabled)
- [ ] Shadows are subtle (max 0.1 alpha)
- [ ] Border radius is consistent
- [ ] Sufficient white space around elements
- [ ] Mobile-responsive (works at 320px width)
- [ ] Clear visual hierarchy established

## Resources

See `references/examples.md` for detailed before/after examples of applying these principles to real components.
