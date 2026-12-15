---
title: Designing and running a World Cup fantasy game for 23 friends
subtitle: OccyPicks, a self-initiated side project. I designed the game, the
  product and the brand, built it as a live web app and ran it across the 2026
  FIFA World Cup.
live_link:
  label: Try the live prototype
  href: https://occypicks.com
description: "Case study: self-initiated product, game and experience
  design for a season-long fantasy draft played by 23 friends across the 2026
  FIFA World Cup."
breadcrumb: Play → OccyPicks
meta:
  - label: My Role
    value: Game design, product design and build
  - label: Context
    value: Self-initiated side project
  - label: Timeline
    value: Feb – Jul 2026
  - label: Built for
    value: 23 friends
  - label: Deliverables
    value: |-
      Game and scoring system
      Design system and brand
      Live web app
      Post-season analysis
draft: false
hero_html: >
  <video class="cs-hero-media" autoplay muted loop playsinline
  poster="images/occypicks/occy-poster.webp">
    <source src="images/occypicks/occy.mp4" type="video/mp4">
  </video>
gated: false
next: super-fund
---

## Context | Fantasy football is the wrong shape for a World Cup with friends

Every four years my friend group, a couple of dozen people across cities and time zones, looks for a way to follow the World Cup together. Fantasy formats are built for domestic leagues, and in a draft of national teams whoever lands the favourites wins, while everyone else loses interest once their teams are out.

I set four goals before designing anything:

- **Fair:** weak teams still give you a real chance of winning.
- **Effortless:** no admin and no manual scoring.
- **Social:** shared live moments.
- **Legible:** anyone can see where they stand without reading a rulebook.

The constraints were fixed: 48 teams and 23 players meant about two teams each, and most people would only open it on their phone.

<div class="cs-image-half-grid">
<div class="cs-image-half"><img class="cs-phone" src="images/occypicks/m-landing.webp" alt="OccyPicks on mobile, landing page"></div>
<div class="cs-image-half"><img class="cs-phone" src="images/occypicks/m-leaderboard.webp" alt="OccyPicks on mobile, leaderboard"></div>
</div>
<div class="cs-image-caption">Mobile, where the game was actually played</div>

## Approach | An underdog multiplier made every team worth drafting

The key decision was a scoring rule. I split the 48 teams into four tiers by FIFA ranking and inverted the reward, so a bottom-tier team's points were multiplied by four. The whole game fits in one breath: "win three, draw one, extra for a thrashing, times how much of an underdog your team is".

- **Live draft:** up to two dozen people picking in turn on a timer, with a drag-to-rank list so anyone offline could still take part.
- **Leaderboard:** deliberately un-sporty and near-monochrome, so it could be read at a glance in a group chat argument.
- **Occy:** a hand-drawn octopus that chases flag emoji and repaints itself in their colours, which gave people a reason to visit before kick-off.

I built it in React and Supabase and ran it for the whole tournament.

![The OccyPicks rules screen explaining the scoring system](images/occypicks/rules.webp "The rules screen, with the whole game stated in a few sentences")

## Result | The tiers finished within 3.8 points of each other

23 people played through all 104 matches.

- Average points per team in each tier finished within 3.8 points of each other (×1: 14.8, ×2: 13.3, ×3: 11.0, ×4: 12.0).
- The winner's two teams were both out by the round of 16, and they still won on 57 points.
- I finished second, two points behind, after a single penalty shootout at ×4.

Running it live found problems no prototype would have: an API rate limit broke live scores, a shootout scoring rule was subtly wrong, and some people got stuck at onboarding. I kept designing while it ran, and added a post-season analysis view so the tournament had an ending in the app.

![OccyPicks post-season analysis, with the final standings](images/occypicks/postseason-analysis.webp "Post-season analysis: final standings, top teams and how each tier performed")

## Reflection | Fair on average, and still decided by luck

The multiplier was fair on average, but with only two teams each, the result still swung a lot on luck, and one team on a hot run could decide your month. Levelling that out would have meant more teams per person, which the numbers didn't allow, and it would also have taken away the best part of the game, which was a minnow's unlikely run. I chose to leave that variance in.

The other thing I would keep from this is building what I design and then living with it, because operating the game for a month taught me more than any prototype did.

<div class="cs-image-full tall"><img class="cs-shot" src="images/occypicks/leaderboard.webp" alt="The OccyPicks live leaderboard"></div>
<div class="cs-image-caption">The live standings, where a single hot run could move you up the table</div>
