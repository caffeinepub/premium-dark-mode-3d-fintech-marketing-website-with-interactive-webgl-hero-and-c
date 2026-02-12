# Specification

## Summary
**Goal:** Improve text readability and color contrast across the marketing site in dark mode while preserving the existing futuristic/glass aesthetic.

**Planned changes:**
- Adjust dark-mode color tokens and global text styles so body, secondary, and muted text have stronger contrast on the page background and within glass panels.
- Audit and update section-level Tailwind text opacity usage (e.g., `text-foreground/60`, `/70`, `/80`) to keep paragraphs, nav links, footer links, and small labels readable over gradients and animated/3D backgrounds.
- Refine the `.glass-panel` utility styling (and dependent styles) to ensure consistent legibility for text inside GlassPanel components without changing layout or component structure.

**User-visible outcome:** In dark mode, marketing sections (Hero through Footer) have clearly readable text and links (including inside glass panels) with improved contrast that meets at least WCAG AA for normal text.
