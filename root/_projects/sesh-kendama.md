---
layout: project
title: Sesh, a multiplayer Kendama app
org: UNC Wilmington
period: 2025
role: Developer
team: 4 people
stack: [React Native, Expo, TypeScript, MySQL]
group: university
order: 8
summary: A mobile app for playing Kendama matches against other players over live video, with matchmaking, a leaderboard and profiles.
card_summary: Play Kendama matches against other players over live video.
note: The code is in a private repository, so this page describes the app only.
---

## The idea

Kendama is a Japanese skill toy: a handle, cups and a ball on a string. Sesh lets players compete
in real time from anywhere, matched by skill so beginners don't meet experts.

## My part

- Developed MySQL database structure and API endpoints for the app as well as Sign-in and profile screens in React Native.
- Worked in a team of four with predefined roles: Project manager, Tech Lead, 2 Developers.

## App structure

<pre class="mermaid">
flowchart LR
  subgraph APP["Mobile app: Expo / React Native, TypeScript"]
    direction TB
    UI1[Sign-in and profile]
    UI2[Skill-based matchmaking]
    UI3[Battle screen with live camera]
    UI4[Leaderboard and rewards]
  end

  UI1 & UI2 & UI3 & UI4 --> API[Backend]
  API --> DB[(MySQL)]

  UI3 -.-> MT[Motion tracking and trick recognition]
  MT -.-> PTS[Automatic scoring]

  classDef planned fill:#FFFFFF,stroke:#8A9A92,stroke-dasharray:5 4,color:#5B6B63
  class MT,PTS planned
</pre>
<p class="diagram-note">Dashed: planned but not finished.</p>

## The KEN game mode

Players take turns setting tricks and trying to match each other. If a player fails to match a landed trick, they receive the next letter in K-E-N. The first player to spell KEN is eliminated, and the last player standing wins.

<pre class="mermaid">
stateDiagram-v2
  [*] --> SetTrick
  SetTrick: Player A sets a trick
  SetTrick --> Attempt
  Attempt: Player B tries to match it
  Attempt --> NextTurn: lands it within allowed tries
  Attempt --> Letter: fails
  Letter: Player B gets the next letter of K-E-N
  state Check <<choice>>
  Letter --> Check
  Check --> NextTurn: fewer than 3 letters
  Check --> GameOver: spelled KEN
  NextTurn: Next turn
  NextTurn --> SetTrick
  GameOver: Player A wins
  GameOver --> [*]
</pre>

