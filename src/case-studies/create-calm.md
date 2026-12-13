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
hero_image: /images/create-calm/hero.webp
hero_caption: "Create Calm turning a pose into music, with the current chord and scores along the bottom"
---

## Context | Reading emotion from posture with nothing but a webcam

In 2020 most work on reading emotion from the body, or turning movement into music, came from computer science, with large datasets and specialist hardware. My research question was whether accessible tools like ml5.js could carry a design artefact for studying that kind of system.

- **Solo project:** my Master of Interaction Design research at the University of Sydney, supervised by Lian Loke and Liam Bray. The research, design and code were mine.
- **One hard constraint:** it had to run in a browser with only a laptop webcam, so nobody had to install anything during COVID-19 restrictions.
- **Three stages:** recognise emotion, translate it, and express it as music.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/pipeline.webp" alt="A table of options across five steps, physical input, vision model, machine learning model, composition and sound generation, with a highlighted path through human pose, PoseNet, regression, Markov chain and Tone.js"></div>
<div class="cs-image-caption">The options I weighed at each stage, and the path I took through them</div>

## Approach | Nine poses trained the model, and two parts of the music carried emotion

- **Model:** I fine-tuned PoseNet, which tracks 17 points on the body, with a regression layer that scored valence (miserable to happy) and arousal (tired to alarmed).
- **Data:** nine poses drawn from four studies of how people express emotion physically, chosen because trunk position and openness changed consistently along each axis.
- **Scores over labels:** a regression model moved smoothly as a person moved, where my first classification model jumped between categories.
- **Music:** valence drove the harmony, from major and simple to minor and complex, and arousal drove the timbre, brightening the sound and shortening each note.
- **Response:** timbre changed almost instantly while harmony followed the chords, which gave an immediate response and a slower, more expressive one.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/poses-on-circumplex.webp" alt="Eight webcam frames of the same person in different poses, each overlaid with the tracked skeleton, arranged around a chart of emotion words, with a ninth neutral pose in the centre"></div>
<div class="cs-image-caption">The nine training poses, placed on Russell's circumplex of affect</div>

## Result | About 20 people tried it, and showed where it broke

About 20 people tried Create Calm in person, during the build and at the grad show, and found having their posture turned into music enjoyable and engaging. Their sessions also showed where it broke:

- It misread people who expressed emotion less typically.
- The camera had to match the height and angle used in training.
- Low light made tracking less reliable.

Adding a second person's poses made the model worse, so the final version went back to a single, carefully posed set. In 2026 I fixed the code for current browsers: [try the live demo](https://mattleete.github.io/create-calm/) (needs a webcam and sound) or [watch the short video](https://www.youtube.com/watch?v=4MSSROh4RVo).

<div class="cs-image-full"><div class="img-ph-sm"></div></div>
<div class="cs-image-caption">Image needed: someone using it at the grad show, or a short loop from the demo video</div>

## Reflection | Test the experience as early as the system

I took on a harder technical challenge than I had a backup plan for, and a formal user study moved to future work, so the findings say more about building the system than about how people experience it.

A structured study earlier would have surfaced what I only named at the end. Because it reads posture passively, and arguably reads posture rather than emotion, Create Calm works more as a tool for self-reflection than for deliberate expression, which changes how it should be designed.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/training-poses.webp" alt="Nine webcam frames of the same person in the training poses, each overlaid with the tracked skeleton"></div>
<div class="cs-image-caption">The single, carefully posed training set</div>
