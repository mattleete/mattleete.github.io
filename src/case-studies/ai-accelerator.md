---
title: "Designing an internal AI product people could trust"
subtitle: "Product design and project management for an internally funded AI product at a global professional services firm, from a first version that missed to a funded full build."
description: "Case study: resetting an executive-led AI product after its first round of testing, and designing the MVP around trust in the output. Password-protected."
breadcrumb: "Work → AI product"
meta:
  - { label: "My Role", value: "Product Designer & Project Manager" }
  - { label: "Context", value: "Internally funded AI product\nProfessional services" }
  - { label: "Timeline", value: "Two sprints · 2024" }
  - { label: "Team", value: "Design team (which I managed)\nDevelopment team" }
  - { label: "Deliverables", value: "Research and insights\nWireframes and prototypes\nTested MVP design" }
gated: true
draft: false
next: super-fund
hero_image: /images/ai-accelerator/hero.png
hero_caption: "A detailed report with a passage highlighted and its source excerpts open in the side panel, redrawn with dummy content"
---

## Context | An executive-led AI product, scoped before the user need was defined

This was an unusual engagement, in that the client was the firm itself. The product was an internally funded AI tool intended to speed up how client services were delivered, with the aim of cutting a project's discovery phase from about two weeks to two days. It was a strategic initiative led by senior executives rather than a response to a need a team had raised, and the V1 MVP was scoped by the executive stakeholders before it had been tested with the people who would use it.

I was the product designer and the project manager. I managed the design team, contributed to the MVP product strategy, ran stand-ups with the development team, and ran the design process across two sprints in 2024: research and insights workshops to establish the current state, ideation, wireframes, user testing, and design updates from what testing found.

<div class="cs-image-full"><div class="img-ph-sm"></div></div>
<div class="cs-image-caption">Image needed: the V1 MVP as briefed, redrawn as a low-fidelity wireframe</div>

## Approach | Resetting the scope, then designing for trust

We designed V1 to the executive brief, and the first round of user testing showed that it didn't solve a real problem for the people it was built for. I escalated the insights immediately. In my opinion refining V1 would have produced a better-designed version of the wrong product, and every sprint spent on it would have made the reset harder to argue for.

Escalating was only useful if we came back with a better answer, so I requested direct access to the internal business unit who would be using the product. We worked closely with them to redefine the product vision and scope around what their work actually needed, and the executive approved the revised scope.

Early research had also surfaced the issue that shaped the design. People were not confident in the accuracy of what an LLM would give them, and that lack of trust was a significant risk to adoption, because an answer the user doesn't believe will go unused, or be checked so thoroughly that it saves no time. We built every element of the MVP to be transparent about where its output came from. I worked directly with the development team on the solution architecture, because traceability depended on how the system handled and stored its sources, so it had to be agreed with the developers early rather than designed on top at the end.

<div class="cs-flow" role="group" aria-label="How the project was reset after the first round of testing">
<div class="cs-flow-lane">
<div class="cs-flow-label">V1, as briefed</div>
<ol class="cs-flow-steps">
<li>Scope set by the executive sponsors</li>
<li>V1 MVP designed to that brief</li>
<li class="is-miss">First round of testing: no real user problem solved</li>
</ol>
</div>
<div class="cs-flow-lane">
<div class="cs-flow-label">The reset</div>
<ol class="cs-flow-steps is-reset">
<li>Findings escalated straight away</li>
<li>Vision and scope redefined with the business unit</li>
<li>New scope approved by the executive</li>
<li>MVP designed around trust in the output</li>
<li class="is-outcome">Funded for full build</li>
</ol>
</div>
</div>

## Result | Funded for full build, with the trace feature in the shipped product

The clearest expression of the trust work was the trace feature. A user could highlight any part of the output and see the sources the LLM had generated it from, and clicking a figure opened the original document at the passage it came from. A data confidence view colour-coded the report's high and low confidence areas, and a flag let the user mark a passage for review, so a reviewer could find the weaker parts of a report and check them against their sources rather than re-reading the whole thing.

I pitched the trust-led design to the executive sponsors. The MVP was selected for continued internal funding, identified as a global priority and moved into full build. The trace feature was praised by the executive team and the business unit, and it made it into the shipped product.

<div class="cs-image-full"><div class="img-ph-sm"></div></div>
<div class="cs-image-caption">Image needed: the trace feature close up, from a highlighted passage to its source in the original document, with dummy content</div>

## Reflection | Get to the users before V1 is scoped

The V1 problem only surfaced at the first round of testing, which was also the first time the business unit's view entered the work. If I ran this again I would push for access to them before V1 was scoped, since a few early conversations would have cost far less than a reset.

The trust work confirmed something I now apply to any AI product, which is that the first question is whether people will believe the output, and the design has to answer that before it answers anything else.

<div class="cs-image-full"><div class="img-ph-sm"></div></div>
<div class="cs-image-caption">Image needed: the data confidence view, with the report colour-coded by confidence</div>
