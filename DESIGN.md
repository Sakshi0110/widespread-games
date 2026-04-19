# widespread-games Design System

`widespread-games` uses a light theme with a restrained McLaren-orange brand language, flat Material 3-inspired surfaces, and generous spacing. The UI should feel energetic and modern without becoming visually noisy.

This document defines the visual rules for the product at a system level.

## Design Direction

The product should feel:

- light, fast, and clean
- bold without being heavy
- playful without becoming childish
- visually flat, with depth created through color layering instead of shadows
- spacious, with clear breathing room around major content blocks

The orange brand identity should be visible, but not overwhelming. Most of the interface should rely on warm neutrals and light surfaces, with orange used selectively for emphasis, active states, and game energy.

## Core Principles

- Use a light theme across the application.
- Use flat UI only. Do not use drop shadows for elevation.
- Create hierarchy through tonal layering, spacing, borders, and scale.
- Prefer rounded, Material 3-style shapes and soft container contrast.
- Keep interactions visually direct and easy to read at a glance.
- Preserve generous whitespace on every page.
- Use motion with intent during gameplay and transitions, not as decoration.

## Brand Palette

The palette is anchored in McLaren-inspired orange tones, supported by warm neutrals and a cool blue secondary.

### Brand Orange Scale

- `orange-50`: `#FFF3EB`
- `orange-100`: `#FFE1CC`
- `orange-200`: `#FFC299`
- `orange-300`: `#FFA366`
- `orange-400`: `#FF8433`
- `orange-500`: `#FF6A00`
- `orange-600`: `#E65F00`
- `orange-700`: `#BF4F00`
- `orange-800`: `#993F00`

### Secondary Blue Scale

The blue should be bright enough to separate from orange but not so dark that it feels corporate or heavy. For this system, use a clean sky-blue family rather than Prussian blue.

- `blue-50`: `#EDF7FF`
- `blue-100`: `#D6EEFF`
- `blue-200`: `#AEDCFF`
- `blue-300`: `#7CC7FF`
- `blue-400`: `#45AEFF`
- `blue-500`: `#178FFF`
- `blue-600`: `#0E74D4`
- `blue-700`: `#0B5DA8`

### Warm Neutral Scale

- `neutral-0`: `#FFFFFF`
- `neutral-25`: `#FFFDFB`
- `neutral-50`: `#FAF7F4`
- `neutral-100`: `#F3EEE8`
- `neutral-200`: `#E7DED4`
- `neutral-300`: `#D6C9BC`
- `neutral-400`: `#B9AA9B`
- `neutral-500`: `#8C7E71`
- `neutral-600`: `#6A5E54`
- `neutral-700`: `#4D453E`
- `neutral-800`: `#342E29`
- `neutral-900`: `#211D19`

### Semantic Colors

- `success`: `#2E7D32`
- `success-container`: `#E8F5E9`
- `warning`: `#B26A00`
- `warning-container`: `#FFF4D6`
- `error`: `#C62828`
- `error-container`: `#FDECEC`
- `info`: `#1565C0`
- `info-container`: `#EAF3FF`

## Role-Based Color Tokens

Use role-based tokens in implementation rather than hard-coding palette values directly into components.

### Primary

Primary should be used sparingly and intentionally.

- `color-primary`: `#E65F00`
- `color-on-primary`: `#FFFFFF`
- `color-primary-container`: `#FFE1CC`
- `color-on-primary-container`: `#6B2D00`

Use primary for:

- primary CTA buttons
- active pack selection states
- key gameplay highlights
- streak emphasis
- selected navigation indicator

Do not use primary as a full-page background.

### Secondary

- `color-secondary`: `#178FFF`
- `color-on-secondary`: `#FFFFFF`
- `color-secondary-container`: `#D6EEFF`
- `color-on-secondary-container`: `#0B3D66`

Use secondary for:

- secondary actions
- informational chips and badges
- supporting navigation states
- link emphasis where orange would feel too aggressive

### Surface System

- `color-background`: `#FFFDFB`
- `color-surface`: `#FFFFFF`
- `color-surface-variant`: `#FAF7F4`
- `color-surface-container`: `#F3EEE8`
- `color-surface-container-high`: `#EDE5DD`
- `color-surface-container-highest`: `#E7DED4`
- `color-outline`: `#D6C9BC`
- `color-outline-strong`: `#B9AA9B`

### Text

- `color-text-primary`: `#211D19`
- `color-text-secondary`: `#4D453E`
- `color-text-tertiary`: `#6A5E54`
- `color-text-disabled`: `#8C7E71`
- `color-text-on-dark-accent`: `#FFFFFF`

### States

- `color-success`: `#2E7D32`
- `color-success-container`: `#E8F5E9`
- `color-error`: `#C62828`
- `color-error-container`: `#FDECEC`
- `color-warning`: `#B26A00`
- `color-warning-container`: `#FFF4D6`

## Background Strategy

The app is light themed and should avoid flat white emptiness.

Use:

- `color-background` as the default page background
- `color-surface` for major cards and content containers
- `color-surface-variant` and `color-surface-container` to create tonal separation between page sections

Avoid:

- dark hero sections
- saturated full-screen orange backgrounds
- heavy gradients behind text-heavy pages

Subtle tonal shifts are preferred over dramatic contrast.

## Typography

Use `Open Sans` as the primary typeface throughout the app.

Fallback stack:

`"Open Sans", "Segoe UI", sans-serif`

### Type Principles

- prioritize readability and speed of scanning
- use strong size contrast rather than heavy decoration
- avoid overly condensed text blocks
- keep gameplay labels highly legible at distance

### Type Scale

- `display-lg`: `64px / 72px`, weight `700`
- `display-md`: `52px / 60px`, weight `700`
- `display-sm`: `40px / 48px`, weight `700`
- `headline-lg`: `32px / 40px`, weight `700`
- `headline-md`: `28px / 36px`, weight `700`
- `headline-sm`: `24px / 32px`, weight `700`
- `title-lg`: `20px / 28px`, weight `600`
- `title-md`: `18px / 26px`, weight `600`
- `title-sm`: `16px / 24px`, weight `600`
- `body-lg`: `18px / 30px`, weight `400`
- `body-md`: `16px / 26px`, weight `400`
- `body-sm`: `14px / 22px`, weight `400`
- `label-lg`: `14px / 20px`, weight `600`
- `label-md`: `13px / 18px`, weight `600`
- `label-sm`: `12px / 16px`, weight `600`

### Typography Usage

- Use `display` and `headline` styles sparingly for hero areas, pack titles, and important results.
- Use `title` styles for section headers and card titles.
- Use `body-md` as the default paragraph and UI-support copy size.
- Use `label` styles for buttons, chips, navigation items, and compact metadata.

## Spacing

Pages should feel open and uncompressed.

Base spacing unit: `8px`

Recommended spacing scale:

- `space-1`: `4px`
- `space-2`: `8px`
- `space-3`: `12px`
- `space-4`: `16px`
- `space-5`: `20px`
- `space-6`: `24px`
- `space-8`: `32px`
- `space-10`: `40px`
- `space-12`: `48px`
- `space-16`: `64px`
- `space-20`: `80px`

### Page Padding

- desktop page padding: `32px` to `48px`
- tablet page padding: `24px` to `32px`
- mobile page padding: `16px` to `20px`

Never let major pages feel edge-to-edge unless a specific gameplay scene intentionally uses full-width layout.

## Shape and Radius

The interface should use rounded geometry inspired by Material 3.

Recommended radius scale:

- `radius-sm`: `10px`
- `radius-md`: `16px`
- `radius-lg`: `24px`
- `radius-xl`: `32px`
- `radius-pill`: `999px`

### Shape Usage

- buttons: `16px`
- input fields: `16px`
- cards: `24px`
- modal/dialog containers: `28px`
- chips and pills: `999px`
- gameplay cards: `24px` to `32px`

Rounded corners should feel intentional and soft, but not cartoonish.

## Elevation and Surfaces

The system is flat. Do not use traditional shadows to communicate depth.

Instead, create hierarchy using:

- tonal contrast between surfaces
- clear outlines
- spacing around containers
- subtle scale changes on interaction

### Surface Rules

- primary content lives on `color-surface`
- nested or grouped content can use `color-surface-variant` or `color-surface-container`
- use `color-outline` for card borders and dividers
- avoid stacking too many near-identical surface tones in one view

## Borders and Dividers

- default border width: `1px`
- strong border width: `2px`
- default border color: `color-outline`
- strong border color: `color-outline-strong`

Use borders more than shadows. Borders are part of the visual language.

## Buttons

### Primary Button

- background: `color-primary`
- text: `color-on-primary`
- flat appearance
- no shadow
- use for the main action on a page

### Secondary Button

- background: `color-secondary-container`
- text: `color-on-secondary-container`
- border optional if needed for contrast

### Tertiary / Text Button

- background: transparent or very light neutral
- text: `color-text-primary` or `color-secondary`
- use sparingly for low-emphasis actions

### Button Interaction

- hover: use stronger tonal contrast, not shadow
- active: slightly darken or compress visually
- focus: use a clear outline ring, preferably secondary blue
- disabled: reduce contrast and remove saturated fill

## Inputs and Forms

Inputs should feel quiet and readable.

- use `color-surface` or `color-surface-variant` backgrounds
- use visible borders, not shadow-based fields
- labels should stay outside the field when possible for clarity
- placeholder text should be lower contrast than labels
- focused input should use blue outline emphasis

## Navigation

The navbar should be clean, light, and stable.

- use a light surface background
- use orange only for active or selected states
- avoid over-highlighting every nav item
- maintain strong spacing between links
- keep auth, pack browsing, and leaderboard links easy to locate

## Cards

Cards are central to the product, especially during gameplay.

### General Card Rules

- use large rounded corners
- use tonal surfaces instead of shadows
- use clear internal padding
- keep text hierarchy simple and readable

### Gameplay Cards

Gameplay cards should be the most visually prominent components in the app.

- large image area
- strong item title
- minimal supporting clutter
- hidden value before guess
- revealed value state after input
- strong success and error feedback states

Cards should feel substantial without using shadow. Their size, border, color contrast, and motion should carry the weight.

## Motion

Motion should be meaningful and focused mostly on gameplay.

### Motion Principles

- prefer short, clear transitions
- animate position, opacity, and scale
- avoid floaty or delayed movement
- use motion to explain state changes

### Key Motion Patterns

- challenger card moves up or down on guess
- values reveal after the guess resolves
- central success or failure marker appears briefly
- challenger card transitions into the reference position
- new challenger enters from the right

### Timing Guidance

- hover transitions: `120ms` to `160ms`
- state changes: `180ms` to `240ms`
- gameplay transitions: `240ms` to `400ms`

Use easing that feels crisp and controlled rather than bouncy.

## Iconography

- use simple, rounded icons
- icons should match the friendly Material-like geometry
- avoid thin, fragile icon sets
- up and down directional indicators must be clear at a glance

## Page-Specific Guidance

### Gameplay Page

- near full-screen composition
- minimal distractions outside the core comparison UI
- cards should dominate the viewport
- keyboard input should feel like the primary interaction method

### Auth Pages

- simple and uncluttered
- single-column or centered layout
- enough breathing room to feel calm, not empty

### Leaderboard Page

- clear ranking hierarchy
- visually separate current user if present
- use orange and blue accents sparingly to guide attention

### Pack Selection Page

- pack cards should be visual and scannable
- pack title, theme, and short descriptor should be enough to decide quickly

## Accessibility

- maintain strong text contrast on all surfaces
- do not rely on color alone for correctness feedback
- success and failure states should include icon or text reinforcement
- ensure keyboard-first interaction works cleanly
- focus states must be visible on all interactive elements

## Implementation Notes

When this design is implemented:

- define role-based tokens first
- map components to those tokens consistently
- do not introduce shadows later as an ad hoc fix for weak hierarchy
- solve hierarchy problems with spacing, borders, contrast, and scale

## Summary

The `widespread-games` design system is a light, flat, spacious UI built around warm neutrals, restrained McLaren orange, a clean sky-blue secondary, and Material 3-inspired tonal surfaces.

It should feel modern, energetic, and highly readable, with the strongest visual intensity reserved for the gameplay experience itself.
