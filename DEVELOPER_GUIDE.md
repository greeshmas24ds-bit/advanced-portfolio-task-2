# CSS3 Architecture - Developer Guide

## Architecture Overview

This portfolio uses a **mobile-first, CSS-variable-driven architecture** that emphasizes:
- **Semantic structure** using CSS Grid for layout
- **Component flexibility** using Flexbox for alignment
- **Scalable theming** through CSS custom properties
- **Accessibility first** with WCAG AAA compliance
- **Performance optimization** through efficient CSS

---

## Design Principles

### 1. Mobile-First
Start with mobile styles, enhance for larger screens:
```css
/* Base styles (mobile) */
.element { width: 100%; }

/* Tablet enhancement */
@media (min-width: 600px) {
  .element { width: 50%; }
}

/* Desktop enhancement */
@media (min-width: 901px) {
  .element { width: 33%; }
}
```

### 2. CSS Variables for Everything
Never hardcode design tokens:
```css
/* ❌ Bad */
.card { padding: 24px; margin: 32px; color: #334155; }

/* ✅ Good */
.card {
  padding: var(--space-lg);
  margin: var(--space-xl);
  color: var(--text-secondary);
}
```

### 3. Semantic Grid Structure
Use meaningful area names:
```css
.site-grid {
  grid-template-areas:
    "header"    /* Sticky top */
    "hero"      /* Feature banner */
    "content"   /* Main content */
    "footer";   /* Bottom */
}

.site-header { grid-area: header; }
.hero { grid-area: hero; }
.content { grid-area: content; }
.site-footer { grid-area: footer; }
```

### 4. Flexbox for Components
Use flexbox for internal component alignment:
```css
.card-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  flex: 1;  /* Grow to fill */
}

.card-actions {
  display: flex;
  gap: var(--space-sm);
  flex-wrap: wrap;
}
```

### 5. Consistent Spacing Scale
Use the predefined scale exclusively:
```css
/* Available: xs, sm, md, lg, xl, 2xl, 3xl, 4xl */
/* 4px, 8px, 16px, 24px, 32px, 48px, 64px, 80px */

.section {
  margin-bottom: var(--space-2xl);  /* 48px */
}

.form-group {
  margin-bottom: var(--space-lg);   /* 24px */
}

.list-item {
  margin-bottom: var(--space-sm);   /* 8px */
}
```

---

## Component Architecture

### Base Components

#### Cards
```css
.card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  border: var(--border-width) solid color-mix(in srgb, var(--text) 5%, transparent);
  transition: var(--transition-all);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

**Key Pattern:**
- Surface background
- Consistent border/shadow
- Hover elevation change
- Smooth transition

#### Buttons
```css
.cta {
  /* Size */
  padding: 0.875rem 1.75rem;
  min-height: 44px;
  
  /* Color */
  background: var(--accent);
  color: white;
  
  /* Interaction */
  transition: var(--transition-all);
  cursor: pointer;
  
  /* Effect */
  box-shadow: 0 4px 12px rgba(0, 102, 204, 0.25);
}

.cta:hover {
  background-color: var(--accent-hover);
  box-shadow: 0 8px 20px rgba(0, 102, 204, 0.35);
  transform: translateY(-2px);
}
```

**Key Pattern:**
- 44px minimum for accessibility
- State colors (default, hover, focus, active)
- Semantic shadow escalation
- Smooth transitions

#### Forms
```css
input, select, textarea {
  padding: 0.75rem var(--space-md);
  border: var(--border-width-focus) solid color-mix(in srgb, var(--text) 30%, transparent);
  border-radius: var(--radius);
  font-family: inherit;
  font-size: var(--font-size-base);
  transition: var(--transition-all);
  min-height: 44px;
}

input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);
  outline: none;
}
```

**Key Pattern:**
- Consistent sizing
- Clear focus states
- Shadow ring for visual feedback
- Inherited typography

---

## Responsive Grid Patterns

### 1. Single to Multi-Column
```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--gap-lg);
}

@media (min-width: 600px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 901px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 2. Sidebar Layout
```css
.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--gap-lg);
}

@media (min-width: 900px) {
  .layout {
    grid-template-columns: 2fr 1fr;
    align-items: start;
  }
}
```

### 3. Auto-Fit Responsive
```css
.gallery {
  display: grid;
  /* Never shrinks below 280px, grows to fill available space */
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--gap-lg);
}
```

---

## Animation Strategy

### Entrance Animations
Applied to components as they load:
```css
@keyframes slideUpFade {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-inner {
  animation: slideUpFade 0.8s ease-out;
}
```

### Staggered Animations
Multiple items animate in sequence:
```css
.project-card {
  animation: fadeInUp 0.6s ease-out backwards;
}

.project-card:nth-child(1) { animation-delay: 0.1s; }
.project-card:nth-child(2) { animation-delay: 0.2s; }
.project-card:nth-child(3) { animation-delay: 0.3s; }
```

### Interaction Animations
Respond to user actions:
```css
.cta:hover {
  transform: translateY(-2px);
  transition: var(--transition-all);
}

.project-card:hover img {
  transform: scale(1.05);
}
```

### Reduced Motion Respect
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Theme System

### How It Works

1. **CSS Variables Define Colors**
```css
:root {
  --text: #0f172a;
  --accent: #0066cc;
}

:root[data-theme="dark"] {
  --text: #f1f5f9;
  --accent: #60a5fa;
}
```

2. **JavaScript Manages Theme**
```javascript
function applyTheme(theme) {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
}
```

3. **Elements Auto-Update**
```css
.element {
  color: var(--text);        /* Updates based on theme */
  background: var(--surface); /* Updates based on theme */
}
```

### Adding New Themed Colors
```css
:root {
  --my-color: #3b82f6;
}

:root[data-theme="dark"] {
  --my-color: #1d4ed8;
}

.my-element {
  color: var(--my-color);  /* Works in both themes */
}
```

---

## Performance Considerations

### 1. CSS Variables Performance
- Variables resolve at runtime (minor performance cost)
- Benefit: No CSS duplication, instant theme switching
- Trade-off: Worthwhile for large projects

### 2. Hardware Acceleration
Use these for best performance:
```css
/* ✅ Accelerated */
transform: translateY(-8px);
opacity: 0.5;

/* ❌ Not accelerated - avoid for animations */
margin: 10px;
left: 10px;
height: 50px;
```

### 3. Animation Timing
```css
/* Fast interactions */
--transition-fast: 100ms;       /* Feedback */

/* Standard transitions */
--transition-base: 150ms;       /* Most interactions */

/* Deliberate animations */
--transition-slow: 250ms;       /* Entrance animations */
--transition-slower: 300ms;     /* Complex sequences */
```

### 4. Lazy Loading
```html
<img src="..." loading="lazy" />
```

---

## Accessibility Checklist

### WCAG AAA Compliance
- ✅ Contrast ratio ≥ 7:1 for text
- ✅ Contrast ratio ≥ 4.5:1 for large text
- ✅ Focus indicators on all interactive elements
- ✅ Keyboard accessible navigation
- ✅ Semantic HTML structure
- ✅ Color not sole indicator
- ✅ Motion/animation can be disabled
- ✅ High contrast mode support

### Testing
```bash
# Manual testing
1. Tab through entire site
2. Toggle high contrast mode
3. Disable animations
4. Switch to dark mode
5. Test on mobile device
6. Use screen reader

# Tools
- Lighthouse (Chrome DevTools)
- WAVE (Web Accessibility Evaluation Tool)
- axe DevTools
- Color Contrast Analyzer
```

---

## Extending the System

### Adding a New Color
```css
:root {
  --primary: #0066cc;
  --primary-hover: #0052a3;
  --primary-focus: #003d7a;
  --primary-light: #e0eeff;
}

:root[data-theme="dark"] {
  --primary: #60a5fa;
  --primary-hover: #3b82f6;
  --primary-focus: #1d4ed8;
  --primary-light: #0c4a6e;
}
```

### Adding a New Animation
```css
@keyframes myAnimation {
  0% {
    opacity: 0;
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.my-element {
  animation: myAnimation var(--transition-base);
}
```

### Adding a New Breakpoint
```css
/* Current: 599px, 900px, 1200px */

/* Add 1440px breakpoint */
@media (min-width: 1440px) {
  .content { max-width: 1400px; }
  .grid { grid-template-columns: repeat(4, 1fr); }
}
```

### Creating Component Variants
```css
/* Base card */
.card { /* ... */ }

/* Variant: elevated */
.card.elevated {
  box-shadow: var(--shadow-xl);
}

/* Variant: bordered */
.card.bordered {
  border: 2px solid var(--accent);
  box-shadow: none;
}

/* Variant: minimal */
.card.minimal {
  border: none;
  box-shadow: none;
  background: var(--surface-strong);
}
```

---

## Maintenance Guidelines

### Code Style
- Use CSS variables for all design tokens
- Follow mobile-first responsive approach
- Keep selectors specific but not overly complex
- Group related properties together
- Add comments for non-obvious patterns

### Documentation
- Document new animations
- Explain unusual breakpoints
- List new color additions
- Note performance considerations

### Testing
- Test on mobile, tablet, desktop
- Test light and dark modes
- Test with animations disabled
- Test keyboard navigation
- Test with screen readers

### Performance
- Monitor CSS file size
- Use DevTools to profile
- Test on slower devices
- Optimize images and assets
- Minimize repaints/reflows

---

## Common Patterns

### Centered Container
```css
.container {
  width: min(var(--container-max-width), calc(100% - 2rem));
  margin: 0 auto;
  padding: 0 var(--container-padding);
}
```

### Consistent Spacing
```css
section { margin-bottom: var(--space-2xl); }
section > :first-child { margin-top: 0; }
section > :last-child { margin-bottom: 0; }
```

### Hover Lift Effect
```css
.interactive:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  transition: var(--transition-all);
}
```

### Image Overlay
```css
.image-container {
  position: relative;
  overflow: hidden;
}

.image-container::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
}
```

---

## Resources

### CSS
- [MDN CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [MDN Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [Can I Use](https://caniuse.com/) - Browser support

### Accessibility
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM](https://webaim.org/)

### Performance
- [MDN Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)
- [Web.dev Performance](https://web.dev/performance/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

## Summary

This architecture provides:
- 🎯 **Maintainability** through CSS variables
- 📱 **Responsiveness** through mobile-first design
- ♿ **Accessibility** through WCAG AAA compliance
- ⚡ **Performance** through efficient CSS
- 🎨 **Flexibility** through theming system
- 🎭 **Polish** through animations and transitions

Happy coding! 🚀
