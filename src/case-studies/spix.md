---
title: "Giving gamers with impaired speech a voice in team chat"
subtitle: "Founder and product designer of Spix App, an accessibility product that let gamers with impaired speech say key callouts to their team, from a design-a-thon category win to a funded accelerator place."
description: "Case study: researching, co-designing and testing an accessibility product for gamers with impaired speech, built around a phrase wheel that played recorded or text-to-speech callouts into voice chat."
breadcrumb: "Work → Spix"
meta:
  - { label: "My Role", value: "Founder & Product Designer" }
  - { label: "Context", value: "Accessibility startup" }
  - { label: "Timeline", value: "Oct 2020 – Dec 2022" }
  - { label: "Team", value: "Founding team\nDevelopers" }
  - { label: "Deliverables", value: "Research and co-design\nFlows, IA and UI in Figma\nWorking proof of concept\nPitch deck and live demo" }
gated: false
draft: false
next: ai-accelerator
hero_image: /images/spix/hero.png
hero_caption: "The Spix App banner"
---

## Context | Online games run on voice, and the tools assume everyone can speak

Team play in online games runs mostly on voice chat. Calling out an enemy, asking for a heal or leading a team through a fight all rely on being able to say it quickly and clearly, and the most popular tools are built around speech, which makes gaming harder for people with impaired speech.

Spix was my idea. I took it to the Remarkable design-a-thon in 2020, formed a team around a shared interest in online gaming, and we entered the e-sports and online gaming category. After the design-a-thon I carried Spix forward as founder and product designer, and held all of the equity in the business. I defined the product vision, value proposition and MVP scope from what our research found, designed the flows, information architecture and UI in Figma, and produced the pitch deck and live demo we took to judges and accelerator panels. I worked on it from October 2020 to December 2022.

<div class="cs-image-full"><div class="img-ph-sm"></div></div>
<div class="cs-image-caption">Image needed: a research or co-design session, or a player using voice chat in a team game</div>

## Approach | A phrase wheel on a key and a flick of the mouse

We ran research, co-design workshops and usability testing with people with impaired speech, autistic people and children with a range of access needs, working with the users themselves rather than through proxies for them.

We built the product around a phrase wheel. A player loaded their key phrases into the wheel, either recorded in their own voice or typed in for text-to-speech, and in a game they held a key, moved the mouse towards a phrase and released the key, and Spix said it to their team. The calls that matter most in team games are short and time-critical, and binding them to a key and a mouse direction kept players' hands where they already were, so a callout didn't mean stopping to type in the middle of a fight.

Spix sat in the audio chain, between the player and their voice chat, so phrases reached teammates as speech through Discord or a game's own voice chat. A player could use it instead of a microphone or alongside one, and their teammates didn't need to install anything. For players who couldn't speak, the concept was a range of text-to-speech voices, so a player could choose one that fitted their persona in the game. We designed against WCAG, and worked through the technical constraints of speech input and game controls with the developers on a working proof of concept.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/spix/phrase-wheel.png" alt="A six-position phrase wheel with Push the point selected at 12 o'clock, and a hold key in the centre"></div>
<div class="cs-image-caption">The phrase wheel, illustrated for this page rather than taken from the original designs</div>

## Result | A category win and a funded accelerator place

Spix won the e-sports and online gaming category and $10,000 at Remarkable's 2020 design-a-thon, which led to a place in its 2021 accelerator with $70,000 in funding. Through the accelerator we met with coaches and mentors several times a week, and by mid-2021 the prototype was in testing with users with a range of specific needs, with each round of usability testing feeding into the next iteration as we worked to finalise it for market.

Around the wheel, I mapped the key screens of the product. Loadouts let a player keep alternative wheels and attach them to a game profile, a recording studio let them record and trim their own clips, a library kept those clips searchable, and a marketplace let them sample and buy clips. The active wheel stayed visible from the home dashboard and the persistent menu, and the game setup covered Zoom and Teams calls as well as games.

<div class="cs-map" role="group" aria-label="The key screens of Spix App and what each one did">
<div class="cs-map-screen"><div class="cs-map-name">Home dashboard</div><ul><li>Active voice wheel</li><li>Navigation</li><li>What's new and tips</li></ul></div>
<div class="cs-map-screen is-core"><div class="cs-map-name">Audio wheel</div><ul><li>Phrase buttons with audio attached</li><li>Keybindings</li><li>Equalise audio levels</li><li>Swap wheel</li></ul></div>
<div class="cs-map-screen"><div class="cs-map-name">Loadouts</div><ul><li>Saved loadouts</li><li>Create, duplicate, favourite</li></ul></div>
<div class="cs-map-screen"><div class="cs-map-name">Recording studio</div><ul><li>Record a new clip</li><li>Edit length and sound</li><li>Name and save</li></ul></div>
<div class="cs-map-screen"><div class="cs-map-name">Library</div><ul><li>Search, tag and filter</li><li>Link to marketplace</li></ul></div>
<div class="cs-map-screen"><div class="cs-map-name">Game setup</div><ul><li>Game profiles</li><li>A wheel per game</li><li>Setup for Zoom and Teams</li></ul></div>
</div>
<div class="cs-image-caption">The key screens and what each needed, redrawn from my original screen map</div>

## Reflection | The cost of the full build ended it

Spix wound down because of the cost to develop the full version of the product. At the time I did not understand how challenging some of the core technical components would be to implement, which required significant work at the operating system level, and I didn't have the money to fund the development.

The key takeaway for me was to consult frequently with technical teams to ensure the feasibility and viability of the product.

<div class="cs-flow" role="group" aria-label="How a player set up and used the phrase wheel">
<div class="cs-flow-lane">
<div class="cs-flow-label">Before a game</div>
<ol class="cs-flow-steps">
<li>Record a phrase, or type it for text-to-speech</li>
<li>Choose a voice for typed phrases</li>
<li>Place each phrase on the wheel</li>
</ol>
</div>
<div class="cs-flow-lane">
<div class="cs-flow-label">In a game</div>
<ol class="cs-flow-steps is-reset">
<li>Hold the wheel key</li>
<li>Move the mouse towards the phrase</li>
<li class="is-outcome">Release, and the team hears it in voice chat</li>
</ol>
</div>
</div>
<div class="cs-image-caption">How a player set up and used the phrase wheel</div>
