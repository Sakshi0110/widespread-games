# Widespread Games Implementation Guide

This file captures the agreed application setup, architecture, and implementation defaults for `widespread-games`. It is intended to remain as the durable source of truth for future implementation work.

## Product Summary

`widespread-games` is a Firebase-native comparison game platform built around curated static game packs, Google-authenticated users, visual card-based gameplay, and per-pack longest-streak leaderboards.

Players:
- sign in with Google
- choose a game pack
- make a fast higher/lower style decision
- continue until the first wrong answer
- compete on pack-specific best streak leaderboards

## Architecture Summary

The app is frontend-first and Firebase-native.

Use:
- React + Vite + TypeScript for the web app
- Firebase Authentication for Google sign-in
- Firestore for application data
- Firebase Storage for pack objects and media
- Firebase Cloud Functions for authoritative run validation and leaderboard updates

Do not use:
- Express
- SQL databases
- a separate custom backend host
- an admin web UI for pack management

## Repository Structure

Use a TypeScript monorepo with these workspaces:

- `apps/web`: React, Vite, TypeScript SPA
- `apps/functions`: Firebase Cloud Functions in TypeScript
- `packages/shared`: shared schemas, DTOs, gameplay types, and rule helpers

Recommended local development flow:
- `npm run dev` starts Vite and the Firebase Emulator Suite
- `npm run build` builds the web app and functions bundle

## Frontend Setup

### Core stack

- React
- Vite
- TypeScript
- React Router
- TanStack Query
- Firebase Web SDK
- Framer Motion

### Routes

- `/`: landing page with hero, sign-in CTA, featured packs, leaderboard preview
- `/packs`: pack browser
- `/packs/:packSlug/play`: full-screen gameplay route
- `/packs/:packSlug/leaderboard`: pack-specific leaderboard
- `/profile`: user stats and best runs

### Frontend responsibilities

- authenticate users with Google via Firebase Auth
- read pack metadata, pack items, profile data, and leaderboards from Firestore
- render gameplay locally with a clear animation state machine
- call Cloud Functions for run creation, guess validation, run progression, and leaderboard updates

### UI and design rules

Use `DESIGN.md` as the visual system source of truth.

Lock these implementation rules:
- light theme only
- flat surfaces only
- no drop shadows
- visible borders and tonal layering for hierarchy
- `Open Sans` as the primary typeface
- full-screen, card-dominant gameplay layout
- keyboard-first controls on gameplay
- minimal chrome on gameplay routes

Gameplay interactions must include:
- hidden challenger value until guess
- arrow-key input and visible on-screen controls
- challenger movement up/down based on guess
- value reveal after submission
- success/failure indicator
- challenger transition into reference slot
- next challenger entrance animation

## Firebase Data Model

Use Firestore as the primary database.

### Collections

- `users/{userId}`
  - firebase uid
  - display name
  - avatar
  - createdAt
  - lastSeenAt

- `packs/{packId}`
  - slug
  - title
  - subtitle
  - comparison mode
  - higher/lower labels
  - hero image
  - publication status
  - item count
  - ordering metadata

- `packs/{packId}/items/{itemId}`
  - item name
  - description
  - comparable value
  - reveal label
  - image URL or storage path
  - optional metadata

- `packs/{packId}/leaderboard/{userId}`
  - best streak
  - display name snapshot
  - avatar snapshot
  - best run id
  - updatedAt

- `runs/{runId}`
  - user id
  - pack id
  - streak
  - status
  - current reference item id
  - current challenger item id
  - timestamps
  - optional seed/session metadata

- `runs/{runId}/rounds/{roundId}`
  - round number
  - reference item id
  - challenger item id
  - player guess
  - correct answer
  - was correct
  - revealedAt

## Storage Layout

Use Firebase Storage for pack source objects and media.

Recommended object layout:
- `/packs/{packSlug}/manifest.json`
- `/packs/{packSlug}/images/...`

No in-app admin UI is required for pack management.

## Cloud Functions Responsibilities

Cloud Functions are the authoritative game backend.

They must:
- verify the authenticated user
- create new runs
- generate valid comparison pairs
- validate guesses
- record round history
- end runs on the first wrong answer
- update personal-best and leaderboard documents only when appropriate
- allow active run recovery

The client must not directly write final streaks or leaderboard results.

### Required function surface

- `startRun(packSlug)`
  - creates a run
  - returns `runId`, reference item, challenger item, and current streak

- `submitGuess(runId, guess)`
  - validates the guess
  - records round outcome
  - returns reveal data, new streak, and either next-round payload or game-over state

- `getActiveRun(runId)`
  - returns recoverable current run state for refresh/resume behavior

Optional:
- `importPack(...)` if pack ingestion should happen through a callable or HTTP function

## Gameplay Logic Defaults

Lock these rules:
- no self-comparisons
- avoid immediate duplicate pair repetition
- avoid immediate reversed-pair repetition
- allow item reuse later in a run
- support shared comparison modes such as `higher/lower` and `earlier/later`
- end the run immediately on the first incorrect guess
- update leaderboard only when the user beats their prior best for that pack

## Pack Management

Pack management is CLI-only.

Provide a script that:
- validates a pack manifest with Zod
- uploads images and manifest to Firebase Storage
- writes normalized pack and item documents to Firestore
- prints a clear import summary and validation failures

Do not build:
- admin web UI
- pack editing UI
- end-user pack creation flows

## Security Defaults

### Firestore

- published packs and leaderboards may be publicly readable if desired
- user profile and run data should be limited appropriately
- direct client writes to leaderboard documents must be denied
- direct client writes that can mutate authoritative run outcome must be denied

### Storage

- pack media can be readable to clients
- write access for pack ingestion should be restricted to admin tooling or Cloud Functions

### Admin access

CLI import and privileged maintenance should use Firebase Admin SDK credentials outside the web client.

## Testing Expectations

### Frontend

- Google auth flow works correctly
- pack browser renders and handles loading/error states
- gameplay supports keyboard interaction and blocks duplicate input during transitions
- refreshing during an active run restores state cleanly
- gameplay remains usable on desktop and mobile

### Functions and Firebase

- `startRun` returns a valid pair
- `submitGuess` correctly handles correct and incorrect guesses
- wrong guesses end runs immediately
- leaderboard updates only on new personal bests
- security rules prevent direct client leaderboard tampering
- invalid manifests are rejected during pack import

### End-to-end

- a user can sign in, start a run, play, lose, and see updated leaderboard state
- a user can refresh during an active run and continue
- multiple users produce correct independent leaderboard entries

## Explicit Defaults

These decisions are already made and should not be re-opened unless requirements change:

- use Firestore, not Realtime Database
- use Firebase Storage for pack objects and images
- use Cloud Functions for authoritative run validation and leaderboard writes
- use React + Vite for the frontend
- use CLI-only pack ingestion
- do not add Express or a custom server
- do not add SQL or non-Firebase persistence

## Assumptions

- “Backend-free” means no traditional dedicated backend service, but Firebase Cloud Functions are acceptable and required for trusted score handling.
- Firebase is the only platform dependency for auth, data, storage, and run authority.
- Game packs are curated static content managed manually by the development team.
- Leaderboard integrity matters enough that gameplay progression and score submission cannot be client-trusted.
