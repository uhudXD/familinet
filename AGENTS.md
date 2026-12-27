<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

# Shadcn/UI Design System Guidelines

All UI development must strictly follow the existing **shadcn/ui design system**, component architecture, theme configuration, and styling conventions used in this project.

The primary goal is to maintain visual consistency, avoid unnecessary CSS overrides, maximize component reusability, and preserve the existing design system.

---

## 1. Always Inspect Existing Components First

Before implementing any UI element, always inspect the existing components in the project.

- Check `components/ui/` before creating or using a new component.
- Read the component implementation to understand its default styles, variants, sizes, and behavior.
- Never assume how a shadcn component is styled.
- Reuse existing components whenever possible.
- Do not recreate components that already exist.
- Do not introduce additional styling when the existing component already provides the required appearance.

**Example: Rounded Button**

When using a Button that needs fully rounded corners:

1. Inspect the existing `button.tsx`.
2. Check whether its default class already includes `rounded-full`.
3. If it does, do not add `rounded-full` again.
4. Only add or modify classes when the existing component does not satisfy the design requirements.

```tsx
// Avoid unnecessary overrides if rounded-full is already the default.
<Button className="rounded-full">
  Get Started
</Button>

// Prefer the existing default styling.
<Button>
  Get Started
</Button>
```

The same principle applies to all components, including Card, Input, Badge, Dialog, Select, Tabs, and other shadcn components.

---

## 2. Never Unnecessarily Override Existing Classes

Avoid duplicating, conflicting with, or overriding existing component styles.

- Do not blindly append Tailwind classes to existing components.
- Do not add classes that are already included in component defaults or variants.
- Avoid conflicting utility classes such as `p-4 p-6`, `rounded-lg rounded-xl`, or `bg-muted bg-white`.
- Preserve existing component variants and styling conventions.
- Do not modify shared component styles just to accommodate a single isolated design unless necessary.
- Prefer existing variants or component props over additional class overrides.
- Avoid using `!important` or Tailwind important modifiers to force styles unless absolutely necessary.

Before adding any class, determine whether the component already provides that styling.

If a component needs a different appearance, first determine whether an existing variant or size can achieve the result.

If no suitable variant exists, consider extending the component using the existing project's conventions.

---

## 3. Theme Inheritance and Color Rules

The project already uses the shadcn theme system.

Background and text colors should inherit automatically from the existing theme and component styles.

**Do not manually define default background and text colors.**

### Rules

- Never add background or text color classes unnecessarily.
- Do not add `bg-background` or `text-foreground` when the default styling already handles them.
- Never use hardcoded Tailwind colors such as `bg-white`, `text-black`, `bg-gray-500`, `bg-red-500`, or similar utilities.
- Do not override existing shadcn component colors.
- Let the existing theme handle default background, foreground, and text colors.
- Use semantic theme tokens only when a specific visual distinction is needed.
- Preserve automatic light and dark theme compatibility.

### Preferred Semantic Tokens

When a different color treatment is necessary, use existing shadcn semantic tokens.

| Purpose | Token |
|---|---|
| Secondary background | `bg-muted` |
| Secondary text | `text-muted-foreground` |
| Primary action | `bg-primary` |
| Primary action text | `text-primary-foreground` |
| Secondary action | `bg-secondary` |
| Secondary action text | `text-secondary-foreground` |
| Borders | `border-border` |
| Input borders | `border-input` |
| Focus outline | `ring-ring` |
| Destructive actions | `bg-destructive` |
| Destructive text | `text-destructive-foreground` |
| Card background | `bg-card` |
| Card text | `text-card-foreground` |
| Popover background | `bg-popover` |
| Popover text | `text-popover-foreground` |
| Accent background | `bg-accent` |
| Accent text | `text-accent-foreground` |

### Examples

**Avoid:**

```tsx
<div className="bg-white text-gray-900">
  Content
</div>

<div className="bg-red-500 text-white">
  Error message
</div>

<div className="bg-blue-50 text-blue-700">
  Information
</div>
```

**Prefer:**

```tsx
// Let the theme and parent handle default colors.
<div>
  Content
</div>

// Use semantic tokens when a visual distinction is required.
<div className="bg-destructive text-destructive-foreground">
  Error message
</div>

<div className="bg-muted text-muted-foreground">
  Information
</div>
```

**Important:** Trust the existing shadcn defaults first. Only add color classes when the design genuinely requires a different semantic color or visual treatment.

---

## 4. Always Prefer Shadcn Components

Whenever an equivalent shadcn component exists, use it instead of building the element from scratch.

Examples:

| UI Element | Preferred Component |
|---|---|
| Buttons | `Button` |
| Cards | `Card` |
| Card headings | `CardHeader`, `CardTitle`, `CardDescription` |
| Card content | `CardContent`, `CardFooter` |
| Text inputs | `Input` |
| Text areas | `Textarea` |
| Dropdowns | `Select` |
| Status labels | `Badge` |
| Checkboxes | `Checkbox` |
| Radio buttons | `RadioGroup` |
| Switches | `Switch` |
| Tabs | `Tabs` |
| Modals | `Dialog` |
| Confirmation dialogs | `AlertDialog` |
| Tooltips | `Tooltip` |
| Dropdown menus | `DropdownMenu` |
| Avatars | `Avatar` |
| Tables | `Table` |
| Skeleton loading | `Skeleton` |
| Separators | `Separator` |
| Breadcrumbs | `Breadcrumb` |
| Pagination | `Pagination` |
| Toast notifications | Existing project notification component |

### Important Rules

- Always check the actual available components before importing them.
- Do not assume every shadcn component is installed.
- Check the existing component's API, variants, and available props.
- Do not recreate functionality that an existing component already provides.
- If a component is missing, follow the project's existing installation and component conventions.

Prefer existing components over custom implementations.

---

## 5. Always Use Shadcn Card for Card-Based Designs

Whenever a design calls for a card, use the shadcn `Card` component.

Do not create standalone card structures using generic div elements when the existing Card component can fulfill the design.

**Preferred:**

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>
      Card description goes here.
    </CardDescription>
  </CardHeader>

  <CardContent>
    Card content goes here.
  </CardContent>
</Card>
```

### Card Styling Rules

- Respect the Card's existing default background.
- Respect its existing border and border radius.
- Respect its existing shadow.
- Do not manually add styles that are already provided.
- Use Tailwind classes only when additional layout or visual customization is necessary.
- Preserve the existing Card component architecture.

If a design requires a different card appearance, inspect the existing Card implementation before modifying its classes.

---

## 6. Tailwind CSS for Layout and Custom HTML

Tailwind CSS is encouraged for layout, spacing, positioning, responsive behavior, and custom HTML elements.

Using regular HTML elements such as `div`, `section`, `article`, `header`, `footer`, and `nav` is perfectly acceptable when appropriate.

For example:

```tsx
<section className="container mx-auto px-4 py-16">
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {/* Shadcn components */}
  </div>
</section>
```

Use Tailwind classes for:

- Flexbox and Grid layouts.
- Responsive breakpoints.
- Spacing and sizing.
- Positioning.
- Alignment.
- Typography adjustments.
- Custom decorative elements.
- Animations and transitions.
- Layout-specific styling.

### Important Distinction

Use shadcn components for actual UI components and interactions.

Use regular HTML elements with Tailwind for structural layout and custom elements.

**Example:**

```tsx
<section className="container mx-auto px-4 py-20">
  <div className="mx-auto max-w-5xl space-y-8">
    <div className="flex

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
