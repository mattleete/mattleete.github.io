---
title: Designing and running a World Cup fantasy game for 23 friends
subtitle: OccyPicks, a self-initiated side project. I designed the game, the
  product and the brand, built it as a live web app and ran it across the 2026
  FIFA World Cup. Live at occypicks.com.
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
  poster="images/occypicks/occy-poster.png">
    <source src="images/occypicks/occy.mp4" type="video/mp4">
  </video>
gated: false
next: super-fund
---

## Context | A tournament-length game for a casual group

Every four years my friend group, a couple of dozen people spread across cities and time zones, looks for a way to follow the World Cup together. Fantasy formats are built for domestic leagues, where you manage a squad of individual players week to week, which is the wrong shape for a one-month tournament. Drafting national teams is simpler, but if you only count wins, whoever drafts Argentina or France runs away with it, and once your teams are knocked out you have nothing left to follow.

I set four goals before designing anything, and used them to settle every decision after that. The game had to be fair, so that weak teams still gave you a real chance of winning. It had to be effortless, with no admin and no manual scoring, social, with shared live moments, and legible, so anyone could see where they stood without reading a rulebook. The constraints were fixed: 48 teams and 23 players meant about two teams each, FIFA set the calendar, and most people would only ever open it on their phone.

<div class="cs-image-half-grid">
<div class="cs-image-half"><img class="cs-phone" src="images/occypicks/m-landing.png" alt="OccyPicks on mobile, landing page"></div>
<div class="cs-image-half"><img class="cs-phone" src="images/occypicks/m-leaderboard.png" alt="OccyPicks on mobile, leaderboard"></div>
</div>
<div class="cs-image-caption">Mobile, where the game was actually played</div>

## Approach | The rules came before any of the screens

The most important design decision was a scoring rule. I split the 48 teams into four tiers of twelve by FIFA ranking and inverted the reward, so a result from a top-tier team was multiplied by one and a result from a bottom-tier team by four. The base scoring stayed simple, three for a win, one for a draw and a bonus point for winning by two or more, and the test was whether I could say the whole game in one breath: "win three, draw one, extra for a thrashing, times how much of an underdog your team is".

The live draft was the hardest piece of UX, with up to two dozen people picking in turn, on a timer, on any device. The detail that mattered most was a drag-to-rank preference list, so anyone who couldn't be online for their turn could still take part without holding the group up. Day to day the app lived on its leaderboard, which I kept deliberately un-sporty, minimal and near-monochrome, so it could be read at a glance in a group chat argument. Occy, a hand-drawn octopus that chases flag emoji and repaints itself in their colours, gave people a reason to open the page before kick-off.

I built it in React with Supabase for sign-in, data and real-time updates, and ran it for the whole tournament.

![The OccyPicks rules screen explaining the scoring system](images/occypicks/rules.png "The rules screen, with the whole game stated in a few sentences")

## Result | The multiplier balanced the game almost exactly

23 people played through all 104 matches. After the tournament I checked whether the multiplier had done its job, and the average points per team in each tier finished within 3.8 points of each other (×1: 14.8, ×2: 13.3, ×3: 11.0, ×4: 12.0), so on average it made very little difference whether you drafted a favourite or a minnow. The winner's two teams were both knocked out by the round of 16 and they still won on 57 points, and I finished second, two points behind, after a single penalty shootout at the ×4 multiplier.

Running it live also found problems no prototype would have. An API rate limit broke live scores, I had a penalty-shootout scoring rule subtly wrong, time zones created edge cases, and some people got stuck at onboarding. I kept designing while it ran, and when the final whistle went I added a post-season analysis view, so the tournament had an ending in the app as well as on the pitch.

![OccyPicks post-season analysis, with the final standings](images/occypicks/postseason-analysis.png "Post-season analysis: final standings, top teams and how each tier performed")

## Reflection | Fair on average, and still decided by luck

The multiplier was fair on average, but with only two teams each, the result still swung a lot on luck, and one team on a hot run could decide your month. Levelling that out would have meant more teams per person, which the numbers didn't allow, and it would also have taken away the best part of the game, which was a minnow's unlikely run. I chose to leave that variance in.

The other thing I would keep from this is building what I design and then living with it, because operating the game for a month taught me more than any prototype did.

<div class="cs-image-full tall"><img class="cs-shot" src="images/occypicks/leaderboard.png" alt="The OccyPicks live leaderboard"></div>
<div class="cs-image-caption">The live standings, where a single hot run could move you up the table</div>
