---
title: "Reading emotion from posture with a webcam, and playing it back as music"
subtitle: "Create Calm, my Master of Interaction Design research project at the University of Sydney. I designed and coded a browser app that estimates emotion from how a person stands and expresses it through generative music."
description: "Case study: a machine learning web app that estimates emotional valence and arousal from body pose, and expresses them through generative music."
breadcrumb: "Play → Create Calm"
meta:
  - { label: "My Role", value: "Research, design\nand development" }
  - { label: "Context", value: "Master of Interaction Design\nUniversity of Sydney" }
  - { label: "Timeline", value: "2020 to early 2021" }
  - { label: "Supervisors", value: "Lian Loke\nLiam Bray" }
  - { label: "Tools", value: "ml5.js and PoseNet\np5.js\nTone.js" }
gated: false
draft: false
next: occypicks
hero_image: /images/create-calm/hero.jpg
hero_caption: "Create Calm turning a pose into music, with the current chord and scores along the bottom"
---

## Context | A webcam, a browser and nothing else

In 2020 libraries like ml5.js were opening machine learning up to designers, but most work on reading emotion from the body, or turning movement into music, came from computer science, with large datasets and specialist hardware. My research question was whether accessible tools could carry a design artefact for studying that kind of system.

This was my research project in the Master of Interaction Design at the University of Sydney, supervised by Lian Loke and Liam Bray. It was a solo project, so the research, the design and all of the code were mine.

I set one hard constraint early: Create Calm had to run in a web browser with nothing but a laptop webcam. With COVID-19 restrictions in place, nobody had to install anything to try it, but every model had to be small enough to run in the browser. I mapped the system as three stages, recognising emotion, translating it and expressing it as music, and listed the options at each.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/pipeline.png" alt="A table of options across five steps, physical input, vision model, machine learning model, composition and sound generation, with a highlighted path through human pose, PoseNet, regression, Markov chain and Tone.js"></div>
<div class="cs-image-caption">The options I weighed at each stage, and the path I took through them</div>

## Approach | Nine poses for the model, and music split in two

Labelled emotion datasets existed for faces but not for the full body, so I fine-tuned PoseNet, an existing model that tracks 17 points on the body, with a small regression layer that turned those points into two scores from Russell's circumplex of affect: valence (miserable to happy) and arousal (tired to alarmed). I combined four studies of how people express emotion physically into nine poses, chosen because features such as trunk position and openness changed consistently along a whole axis. My first classification model jumped between categories as a person moved, while the regression model moved smoothly, which mattered more for real-time music.

For the music I drew on Livingstone's rule system for musical emotion and built it in Tone.js. Valence drove the composition, between a major key with simple harmonies and a minor key with more complex ones, and arousal drove the timbre, opening a filter and shortening each note as energy rose. Harmony could only change as fast as the chords, while timbre changed almost instantly, so together they gave an immediate response and a slower, more expressive one. A Markov chain chose each chord, with two rules on top to handle the ambiguous middle of the valence range and to return home every eighth cycle.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/poses-on-circumplex.jpg" alt="Eight webcam frames of the same person in different poses, each overlaid with the tracked skeleton, arranged around a chart of emotion words, with a ninth neutral pose in the centre"></div>
<div class="cs-image-caption">The nine training poses, placed on Russell's circumplex of affect</div>

## Result | About 20 people tried it, and showed where it broke

About 20 people tried Create Calm in person, during the build and at the Master of Interaction Design grad show, and found having their posture turned into music enjoyable and engaging. Their sessions also showed where it broke. It misread people who expressed emotion less typically, the camera needed to sit at the height and angle used in training, and low light made tracking less reliable.

The clearest finding was about the data. Recording the nine poses with a second person made the model worse across a range of people, most likely because with so little data the second person confused it more than it taught it, and adding outlier poses had the same effect. The final version went back to a single, carefully posed set.

In 2026 I fixed the original code so it runs in current browsers and reworked the sound. [Try the live demo](https://mattleete.github.io/create-calm/) (needs a webcam and sound), or watch the [short demo video](https://www.youtube.com/watch?v=4MSSROh4RVo).

<div class="cs-image-full"><div class="img-ph-sm"></div></div>
<div class="cs-image-caption">Image needed: someone using it at the grad show, or a short loop from the demo video</div>

## Reflection | Test the experience as well as the system

I took on a harder technical challenge than I had a backup plan for. Getting the model and the composer to work took most of the project, and a formal user study was the part that moved to future work, so the findings say more about building the system than about how people experience it.

The single-person dataset also had a cost, which I named in the research. A model trained on consistent physical differences responds well to typical expressions of emotion, but it is arguably reading posture rather than emotion. A structured study earlier would have surfaced a question I only named at the end: because it reads posture passively, Create Calm works more as a tool for self-reflection than for deliberate expression, which changes how it should be designed.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/training-poses.jpg" alt="Nine webcam frames of the same person in the training poses, each overlaid with the tracked skeleton"></div>
<div class="cs-image-caption">The single, carefully posed training set</div>
