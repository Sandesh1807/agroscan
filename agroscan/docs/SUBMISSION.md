# Hackathon Submission — Reference Text

Copy-paste ready answers for the Omnikon submission portal.

**Problem Statement ID:** `Omni_AgriTech_2`
**Project Name:** `AgroScan`
**Team Leader Name:** Sandesh Suresh Mali
**Theme:** AgriTech & FoodTech

## Problem Statement (100–300 words)

Crop diseases and pest infestations destroy a significant portion of yields every
season, especially for smallholder and remote farmers. Early detection is critical,
but most of these farmers have no timely access to agronomists or diagnostic labs —
by the time a disease is identified, the damage has already spread across the field.
Existing AI-based crop diagnosis tools almost always assume a smartphone app and a
stable internet connection, which breaks down exactly where it's needed most:
low-connectivity rural regions. App-store downloads, storage limits, and patchy or
absent network coverage make these "smart" tools unusable for the very users they're
meant to serve. Farmers are left relying on guesswork, delayed expert visits, or
overuse of pesticides as a safety measure — hurting both their income and the
environment. There is a clear need for a lightweight, truly offline-capable tool that
can identify crop diseases and pests directly from a photo, work reliably with zero
or intermittent internet, require no app installation, and still connect to expert
verification when connectivity does return — all while remaining simple enough for
any farmer to use on a basic smartphone browser.

## Proposed Solution

AgroScan is an offline-first Progressive Web App (PWA) for instant crop disease
detection — no app-store download or phone storage needed. A farmer simply opens a
shared link in any phone browser and photographs a crop leaf; an AI model built
directly into the site (via TensorFlow.js) classifies the disease or pest instantly,
even with zero internet, because the model runs client-side and the site is cached by
a Service Worker on first visit. This means AgroScan keeps working fully offline
after that first load — a genuinely offline website, not just an app pretending to
be one. Its zero-install, link-shareable design (works via SMS/WhatsApp) removes the
biggest adoption barrier in rural India: app-store friction and limited phone
storage. A confidence-based hybrid pipeline resolves clear cases instantly on-device,
while uncertain cases sync silently in the background for expert verification once
the farmer is back online — with voice guidance delivered in the farmer's own
regional language for accessibility.

## Still needed before submitting

- [ ] Team Member 2 Name
- [ ] Team Member 2 Email
- [ ] Team Leader Email
- [ ] GitHub Repository URL — push this repo to GitHub and paste the URL here
