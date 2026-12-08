# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (existing repo scaffold). Landing site only; the Folio app is a separate Expo client.

## Users

- **Site visitors:** students, learners, parents, and teachers evaluating Folio. Success = they understand Folio enough to want the app.
- **App users (context):** people keeping private study decks on their phone.

## Product Purpose

Folio is a phone study studio: build a private **deck** (fields, cards, recipe), practise recall or spelling offline, optionally remix a seed, and export a file (Folio JSON, Markdown, CSV, Anki, Quizlet). Studying and export do not use the network. No account is required to study or export.

## Positioning

A private deck that stays on the phone until the owner shares a file — not a cloud flashcard account and not an official exam pack.

## Operating Context

Marketing site for the Folio app. Explains product; download/demo come later. First app seed is exam-prep writing lexis (app-specific; marketing stays generic).

## Capabilities and Constraints

- Landing CTAs: **Coming soon** only (no store links, waitlist, or download yet).
- Locales: English + Traditional Chinese (Hong Kong). Detect system / Accept-Language; English fallback.
- Exam framing on the site: generic “exam prep” — do not name exam boards on the marketing page.
- On-page interactive demo: deferred until the app is ready.
- Do not invent testimonials, pricing, download links, or official exam endorsement.

## Brand Commitments

- Name: **Folio** (untranslated in both locales).
- App vocabulary to keep consistent: deck, card, field, recipe, remix, seed, recall, spelling, review misses.
- Mark: A2b paper-fold leaf. Lavender `public/folio-mark.png` on black; soft-purple `public/folio-mark-light.png` on paper so the crease stays readable. Black-plate icon for favicon and apple-touch.
- Marketing site visual direction: Telegram-like page structure; X-like light/dark dual mode; cool paper / pure black grounds with the app’s lavender signal (light `#4f5d95`, dark `#c4c8ff`).

## Evidence on Hand

- App copy and behaviour in `louiskwt/folio-client` (library, practice, export, HKDSE seed for the app only).
- No testimonials, press, pricing, or store assets in this repo.

## Product Principles

1. Tell the truth: private deck, offline session, portable file.
2. Do not promise CTAs or demos the product cannot fulfill yet.
3. Exam names (if ever used) describe audience, never endorsement — and the marketing site stays generic for now.
4. Prefer clarity over feature lists.
