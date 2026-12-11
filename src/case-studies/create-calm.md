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
overview:
  challenge: "Recognising emotion from the body and expressing it through music had mostly been done by computer scientists with large datasets and custom hardware, and I wanted to know whether a designer could do it with accessible tools."
  approach: "I fine-tuned an existing pose model on a small, deliberately designed dataset so it could score emotion from a webcam, and built a generative music system that expressed those scores through harmony and timbre."
  outcome: "A working prototype that about 20 people tried in person during the build and at the grad show, clear findings on what made a small training set work, and a mapping from emotion to music that I could explain and tune."
gated: false
draft: false
next: occypicks
hero_image: /images/create-calm/hero.jpg
hero_caption: "Create Calm turning a pose into music, with the current chord and scores along the bottom"
---

## A webcam, a browser and nothing else

In 2020 libraries like ml5.js were opening machine learning up to designers, but most work on reading emotion from the body, or turning movement into music, came from computer science, with large datasets and specialist hardware. My research question was whether accessible tools could carry a design artefact for studying that kind of system.

This was my research project in the Master of Interaction Design at the University of Sydney, supervised by Lian Loke and Liam Bray. It was a solo project: the research, the design and all of the code were mine.

I set one hard constraint early: Create Calm had to run in a web browser with nothing but a laptop webcam. With COVID-19 restrictions in place, nobody had to install anything to try it, but every model had to be small enough to run in the browser.

I mapped the system as three stages, recognising emotion, translating it and expressing it as music, and listed the options at each. Most of the project was finding a path through that map that would hold up in a browser.

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/pipeline.png" alt="A table of options across five steps, physical input, vision model, machine learning model, composition and sound generation, with a highlighted path through human pose, PoseNet, regression, Markov chain and Tone.js"></div>
<div class="cs-image-caption">The options I weighed at each stage, and the path I took through them</div>

## Nine poses and one body, instead of a big dataset

Labelled emotion datasets existed for faces but not for the full body, and building one was beyond the project. Instead I fine-tuned PoseNet, an existing model that tracks 17 points on the body, with a small layer on top that turned those points into two scores.

The scores came from Russell's circumplex model of affect: valence (miserable to happy) and arousal (tired to alarmed), each from 0 to 100. I combined four studies of how people express emotion physically into nine poses, one at each end of both axes, one in the middle of each quadrant and one neutral, and recorded a five-second clip of each. Many emotions look alike in the body, so I chose poses whose features, such as trunk position and openness, changed consistently along a whole axis.

| Pose | Valence | Arousal |
|---|---|---|
| Happy | 100 | 50 |
| Excited | 75 | 75 |
| Alarmed | 50 | 100 |
| Annoyed | 25 | 75 |
| Miserable | 0 | 50 |
| Sad | 25 | 25 |
| Tired | 50 | 0 |
| Relaxed | 75 | 25 |
| Neutral | 50 | 50 |

<div class="cs-image-full fit"><img class="cs-shot" src="/images/create-calm/poses-on-circumplex.jpg" alt="Eight webcam frames of the same person in different poses, each overlaid with the tracked skeleton, arranged around a chart of emotion words, with a ninth neutral pose in the centre"></div>
<div class="cs-image-caption">The nine training poses, placed on Russell's circumplex of affect</div>

## Scores on a scale rather than labels

My first prototype used a classification model, which sorted each pose into a category. It had to be retrained every time it started, which made it too slow to test with anyone, and it jumped between categories as a person moved. I wrote my own code to collect the data, train a regression model and load it in the browser. A regression model gives a continuous score, so it moved smoothly through valence and arousal as someone shifted from a hunched, closed posture to an open, upright one. I gave up some range for a response that felt natural, which mattered more for real-time music.

## Adding a second person to the data made the model worse

To help the model cope with different body shapes, I recorded the nine poses with a second person, and it got worse across a range of people. With so little data, the second person most likely confused it more than it taught it. Adding outlier poses had the same effect, so the final version went back to a single, carefully posed set.

That choice had a cost, which I named in the research. A model trained on consistent physical differences responds well to typical expressions of emotion, but it is arguably reading posture rather than emotion, and it can misread anyone who expresses emotion less typically.

## Harmony for how positive, timbre for how energetic

I started with p5.sound, but it couldn't give me the control I needed, so I moved the music to Tone.js. I drew on Livingstone's rule system for musical emotion and split the work between two parts of the sound. Valence drove the composition, moving between a major key with simple harmonies and a minor key with more complex ones. Arousal drove the timbre: higher energy opened a filter to make the sound brighter, and shortened the attack and release of each note.

The split also solved a responsiveness problem. Harmony lagged behind the person because it could only change as fast as the chords, while timbre changed almost instantly, so together they gave an immediate response and a slower, more expressive one.

## Tuning the composer: rules on top of chance

I rebuilt the composer from scratch rather than lean on library code I didn't fully understand. It chose each chord with a Markov chain, picking the next chord from the last one, weighted by the current valence. It handled the extremes well but struggled in the middle, so I added two rules. When valence sat mid-range and the chosen chord pulled the wrong way, it swapped a note to make the chord more ambiguous, turning C major into Csus2, for example. And every eighth cycle it returned to the home chord, which gave the music longer structure without slowing its response.

The hardest call was how much music to generate in each cycle. Short segments responded faster, while longer ones carried emotion better through recognisable progressions and sounded more like music, and I settled on one bar as the balance.

## About 20 people tried it, and showed where it broke

I tested Create Calm informally at several stages as I built it, and about 20 people tried it in person, during the build and at the Master of Interaction Design grad show. They found having their posture turned into music enjoyable and engaging. Their sessions also showed where it broke. It misread people who expressed emotion less typically, the camera needed to sit at the height and angle used in training, and low light made tracking less reliable. I added a prompt telling people to step back when their whole body wasn't in frame, and the rest set the agenda for the next version.

In 2026 I fixed the bugs in the original code so it runs in current browsers, and reworked the sound so energy also blends it from a soft pad to a short pluck. That version is linked below.

## What I'd change: test the experience, not just the system

I took on a harder technical challenge than I had a backup plan for. Getting the model and the composer to work took most of the project, and a formal user study was the part that moved to future work. My testing stayed informal, so the findings say more about building the system than about how people experience it. A structured study earlier would have surfaced a question I only named at the end: because it reads posture passively, Create Calm works more as a tool for self-reflection than for deliberate expression, which changes how it should be designed. The next version would start with testing for mindfulness or creative arts therapy, and read movement as well as static pose.

- [Try the live demo](https://mattleete.github.io/create-calm/) (needs a webcam and sound) and [the code on GitHub](https://github.com/mattleete/create-calm)
- [Short demo video](https://www.youtube.com/watch?v=4MSSROh4RVo)
