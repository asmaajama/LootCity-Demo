# LootCity: Gamified Municipal Discovery Engine

**Selected to present at the AI Day Poster Exhibition, Effat University**

LootCity is a zero-install Progressive Web App that turns visits to local cafés, shops and cultural sites into a collecting game. Players check in at partner venues with GPS and a rotating QR code, earn XP and collectible cards, complete card sets to earn badges and coupons, trade with other players and redeem real perks. Partner merchants fund the perks and see analytics on verified visits and redemptions.

**[Try the live demo →](https://asmaajama.github.io/LootCity-Demo/)**

Built by Group 7 for CS3151 Software Engineering at Effat University (Fall 2026).

<p>
  <img src="welcome.jpg" width="200" alt="Welcome screen">
  <img src="home.jpg" width="200" alt="Player home screen">
  <img src="check-in.jpg" width="200" alt="Successful check-in with a card drop">
  <img src="cards.jpg" width="200" alt="Card inventory">
</p>

## The problem

Local businesses have no cheap, measurable way to turn passers-by into repeat visitors, and explorers have no reliable way to find good local spots or be rewarded for visiting them. Existing apps rely on GPS alone, which can be spoofed, and let anyone review a place they never visited.

## Key features

- **Verified check-ins:** every check-in is checked against a 15 m geofence and a venue QR code that rotates every 30 seconds, so rewards can't be farmed from a distance.
- **Collecting game:** XP, collectible cards in four rarities (Common, Rare, Epic, Legendary), venue card sets that unlock badges and coupons.
- **Trading:** swap duplicate cards one-for-one in each venue's trade shop.
- **Verified reviews:** only players who actually checked in can review a venue.
- **Privacy:** a weekly leaderboard with four visibility levels chosen by the player.
- **Merchant portal:** create cards, run campaigns, scan coupons and track visits and redemptions.
- **Admin console:** issue venue QR codes, review spoofing alerts and moderate reviews.

## AI approach

| Job | Approach |
| --- | --- |
| Nearby-venue suggestions | PostGIS distance query, then a weighted score using distance, cards still needed, time of day, past visits and live perks |
| Personalization later on | Content-based filtering first, then collaborative filtering (LightFM) once there is enough check-in data |
| Plain-language search | A hosted LLM turns a request into filters over verified venue tags |
| Review moderation | The LLM flags suspicious reviews; a human moderator decides |
| Anti-spoofing | Impossible-travel rules plus Isolation Forest anomaly detection |

## What we delivered

- **Software Requirements Specification (134 pages):** market and feasibility study, SDG and Saudi Vision 2030 alignment, literature review, personas and user stories, 55 SMART functional and 13 non-functional requirements, 15 use cases with UML diagrams, C4 architecture, design patterns, class and ER diagrams, a design system and a usability evaluation.
- **Clickable prototype (this repo):** 120+ screens covering the player app on phone and laptop, the merchant portal and the admin console.

**Proposed architecture:** PWA front end, FastAPI backend, PostgreSQL + PostGIS database and a Redis event queue.

## Using the demo

Open the [live demo](https://asmaajama.github.io/LootCity-Demo/) and use the launcher to switch between the player app and merchant dashboard, between phone and laptop views, or to jump to any screen.

| Role | How to sign in |
| --- | --- |
| Player | Start at Welcome, choose Player and sign in with any details. Any verification code is accepted. |
| Merchant | `nafisa@cornicheperks.sa` / `demo1234` |
| Administrator | `admin@lootcity.sa` / `Admin#2026`, then MFA code `482913` |

On the scan screen, use **Simulate successful scan** or **Simulate failed scan** to see the check-in results.

**Limitations:** this is a front-end prototype. There is no server or database; QR validation, geofencing, anti-cheat and payments are simulated. All accounts, venues and figures are fictional demo data stored in your browser, and **Restart** resets them.

## Team

- **Asmaa Jama:** project manager for phases 2 and 4; co-lead on requirements, use cases, architecture and data model, UI wireframes and the test plan
- **Walae Darif**
- **Nafisa Al Hasan**

Instructor: Dr. Passent Elkafrawy
