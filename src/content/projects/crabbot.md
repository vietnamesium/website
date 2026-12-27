---
title: "CrabBot"
description: "Our single-motor robot walked about 11.25 m in 60 seconds."
order: 3
introduction: "I led the mechanical design of CrabBot for MAE 322 at Princeton. Powered by a single motor, CrabBot v8 weighed 11 oz and walked about 11.25 m in 60 seconds."
cover: "../../../assets/img/crabbot-v8.jpg"
alt: "CrabBot v8 with blue leg linkages, a central motor and a small orange crab on the front"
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
---

## Design

Our Mechanical Design competition took inspiration from planetary exploration. The goal was to build a legged robot that could travel as far as possible in one minute. We aimed to fit the robot inside a 12-inch cube, keep its mass under 2 kg and spend less than $450.

We used morphological charts to explore combinations of leg and drive mechanisms. We compared the designs with weighted decision matrices and chose a crab-inspired design.

I designed the assembly in Fusion 360 and modeled how far the robot could walk. My first-principles model accounted for the motor’s torque–speed curve, linkage geometry, power transmission and friction. It helped us decide to replace the gear train with a crank that drove the Jansen linkages directly.

## Results

Compared with our first design, the final robot had **29.65% less mass**, **50% fewer chassis components** and a **33.34% longer stride**.

Over 60 seconds, my model predicted **8.19 m** for the original design and **11 m** for the final design, a **34% increase**. In the timed test, CrabBot v8 walked **about 11.25 m**.

## Earlier designs
