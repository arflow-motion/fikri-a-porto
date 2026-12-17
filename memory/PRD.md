# PRD — Fikri Arif Rachman Portfolio

## Original problem statement

Premium personal portfolio for Fikri Arif Rachman, independent Motion Designer based in Indonesia. Editorial, art-directed (not template), oversized typography, asymmetrical grids, negative space, Framer Motion + Lenis. Sections: kinetic hero with showreel placeholder, Introduction, Selected Works (modals), Personal Experiments, YouTube content, About (portrait placeholder + editable bio), Contact. Site content in Indonesian.
Later revisions: subtle design polish; 3 logo animation videos in Beyond Client Work; swap backgrounds of Motion Works (Selected Works) and Beyond Client Work; modest secondary YouTube section for Mellows HD (Minecraft channel, since 2022, 16,800+ subs, 3 editable thumbnails with titles/views).

## Architecture

React (CRA) static frontend; Framer Motion, Lenis. Styles in App.css. Editable data arrays at top of App.js: projects, logoExperiments, channel, channelVideos. No backend.

## Implemented

- 2026-12-16: CSS consolidated, hero overlap fixed at all widths, contrast/spacing/type polish.
- 2026-12-16: 3 square logo animation placeholders (3 cols desktop/tablet, stacked <600px).
- 2026-12-16: Selected Works now dark (#171717), Beyond Client Work now paper (#e8e5df).
- 2026-12-16: Section 04 rebuilt as modest YouTube experience block (stats list + 3 16:9 thumbnails).

## Backlog

- P1: Replace placeholders with real media
- P2: Real channel/social links and email
