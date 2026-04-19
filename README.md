# widespread-games

`widespread-games` is a web app for rapid, visual comparison games in the style of Higher or Lower.

Players sign in with Google, choose a game pack, and try to build the longest possible streak by deciding whether the next item is higher or lower than the current one on some underlying value. Each pack defines its own comparison rule and content, such as:

- historical events ordered by date
- countries, cities, or states ordered by population
- any other domain where items can be compared on a single numeric or chronological value

The app is centered around fast decision-making, strong visual presentation, and repeatable replay value through randomized comparisons.

## Product Idea

The core concept is simple:

1. The player is shown two large cards.
2. The first card acts as the current reference item.
3. The second card is the challenger.
4. The player decides whether the challenger's hidden value is higher or lower than the reference item.
5. If correct, the run continues and the streak increases.
6. If incorrect, the run ends immediately.

Each run is scored by the player's streak length. For every game pack, the app stores that user's longest streak and uses it for the pack-specific leaderboard.

## Game Packs

A game pack is a static, backend-managed content set that powers one version of the game.

Each pack contains:

- a pack identity and display metadata
- a comparison theme or rule
- a collection of items
- a value for each item
- one or more illustrative images for each item
- display text and labels appropriate for the pack

Examples:

- `Historical Events`: compare whether the second event happened earlier or later
- `Countries by Population`: compare whether the second country is more or less populous
- `Cities by Population`: compare whether the second city is more or less populous

Important constraints:

- game packs are static from the user's perspective
- there is no in-app editing interface for packs
- packs are uploaded and managed through the backend
- packs may live in a database for easy maintenance and updates, but they are expected to change infrequently

## Gameplay Loop

The gameplay loop is intentionally lightweight and continuous.

1. A run starts with a reference item on the left and a challenger item on the right.
2. The player presses the up arrow or down arrow to indicate higher or lower.
3. The challenger animates upward or downward to reflect the chosen direction.
4. Both cards reveal their underlying values.
5. A success or failure indicator appears in the center.
6. If the guess is correct, the challenger becomes the new reference item.
7. A fresh challenger is loaded into the right-hand position.
8. The process repeats until the player makes a mistake.

The run ends on the first wrong answer.

## Endless Replay Model

The game does not end because a pack is "used up."

Instead of progressing through a finite ordered list once, the app samples comparisons from the pack. This means the same items can reappear across a run in different pairings and still remain interesting because the comparison context changes.

For example:

- one round might compare item `3` against item `8`
- a later round might compare item `3` against item `5`
- another later round might compare item `5` against item `8`

Even with repeated items, the decision remains meaningful because the pairing is different. This keeps the game effectively infinite while still using a fixed pack.

## Visual Experience

The main gameplay screen should feel highly visual and full-screen.

Key presentation goals:

- the full viewport is occupied by the comparison experience
- two large cards dominate the screen
- each card includes a prominent image
- the layout makes the comparison immediately legible
- keyboard input should feel fast and satisfying

Round feedback should be animated:

- when the player chooses higher or lower, the second card moves up or down
- both cards then reveal their values
- a tick or cross appears in the center
- the second card transitions into the first card's position
- a new second card enters on the right

This motion is part of the identity of the game, not just decoration. The transition should make the chain of comparisons feel continuous and intuitive.

## Authentication

Users can sign up and sign in using Google authentication.

Authentication exists so players can:

- maintain identity across sessions
- keep their best scores
- appear on leaderboards
- return and continue competing in specific packs

Anonymous play is not part of the current product definition.

## Leaderboards

Leaderboards are separated by game pack.

Each pack has its own ranking table based on longest streak. A player's best run in one pack does not affect their ranking in another pack.

Leaderboard behavior:

- one leaderboard per pack
- each user has a best recorded streak for that pack
- only the longest streak matters for ranking
- a new run updates the leaderboard only if it beats the user's previous best

This structure encourages specialization and replay across multiple pack types.

## Pages and Navigation

The app includes separate pages outside of gameplay.

Planned primary areas:

- home or landing page
- authentication pages or auth entry flow
- game pack selection page
- gameplay page
- leaderboard page

A navbar links to the non-gameplay areas such as authentication, pack browsing, and leaderboards.

The gameplay screen itself remains focused on the cards and controls, with minimal distraction.

## Core Entities

At a product level, the app revolves around a few core entities:

### User

- signs in with Google
- has an account and persistent identity
- owns best scores across packs

### Game Pack

- defines a theme
- defines how the comparison is framed in language
- contains a static item set

### Item

- belongs to one game pack
- has a name or title
- has one underlying comparable value
- has associated image media

### Run

- a single gameplay session for one user in one pack
- continues until the first wrong answer
- produces a streak score

### Leaderboard Entry

- represents a user's best streak for a given pack

## Example Pack Concepts

Some example directions for initial packs:

- historical events by year
- countries by population
- cities by population
- states by population
- mountains by elevation
- rivers by length
- films by box office

The important requirement is that each item has a clear underlying value and that the comparison prompt is instantly understandable.

## Product Principles

`widespread-games` should optimize for:

- immediate comprehension
- quick one-input gameplay
- strong visual appeal
- short rounds with high replayability
- fair and pack-specific competition
- simple content operations through static backend-managed packs

## Non-Goals For Now

To keep the product focused, the following are explicitly out of scope for the current concept:

- user-generated game packs
- in-app editing of pack data
- collaborative or multiplayer real-time play
- pack authoring tools
- finite pack completion as a win condition

## Summary

`widespread-games` is a replayable comparison game platform built around curated content packs, visual card-based gameplay, Google-authenticated users, and per-pack longest-streak leaderboards.

The central experience is a continuous chain of "higher or lower" decisions, where the player compares two illustrated items, reacts quickly, and tries to survive as long as possible without making a mistake.
