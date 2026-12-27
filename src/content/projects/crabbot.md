---
title: "CrabBot"
description: "Our single-motor robot walked about 11.25 m in 60 seconds."
order: 3
subtitle: "Competitive robot for the Mechanical Design course (MAE 322)"
introduction: "Inspired by extraterrestrial exploration, my team was tasked with designing a legged robot to maximize distance traveled within 60 seconds using a single motor, while targeting a 12-inch cubic envelope, a mass under 2 kg, and a budget under $450."
cover: "../../../assets/img/crabbot-v8.jpg"
alt: "CrabBot v8 with blue leg linkages, a central motor and a small orange crab on the front"
coverCaption: "Final CrabBot v8"
figures:
  - src: ../../../assets/img/crabbot-v1.png
    alt: Gray CAD model showing the enclosed chassis and short legs
    caption: Our first CAD model (v1).
  - src: ../../../assets/img/crabbot-v2.png
    alt: Blue CAD model showing the lighter open frame and crank-driven legs
    caption: The redesigned linkage and chassis (v2).
  - src: ../../../assets/img/crabbot-prototype.jpg
    alt: The blue v2 prototype standing on a lab bench
    caption: The physical prototype of CrabBot v2.
    wide: true
---

## Design

Through functional decomposition, morphological charts, and weighted decision matrices, we conceptualized a crab-inspired robot. I led the mechanical design in Fusion 360 and derived first-principles dynamics models incorporating motor torque–speed characteristics, linkage geometry, power transmission, and frictional interactions to identify key parameters governing locomotion performance.

These models helped us decide to replace the gear train with a crank that drove the Jansen linkages directly.

## Compared to our initial design

- **29.65% reduction in mass** (final weight = 11 oz)
- **50% reduction in chassis components**
- **33.34% increase in stride length**
- **34% increase in predicted travel distance** (8.19 to 11 m)

In the timed test, CrabBot v8 traveled **about 11.25 m in 60 seconds**.

## Earlier designs
