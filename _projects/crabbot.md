---
layout: page
title: CrabBot
description: Single-motor locomotion through mechanics and first-principles modeling.
img: assets/img/crabbot.jpg
importance: 3
related_publications: false
---

{% include figure.liquid path="assets/img/crabbot.jpg" class="img-fluid rounded" alt="CrabBot" %}

**Mechanical design lead · MAE 322**

Our challenge was to build a legged robot that traveled as far as possible in 60 seconds using one motor, targeting a 12-inch cubic envelope, a mass below 2 kg, and a budget under $450.

I led the design in Fusion 360 and derived dynamics models incorporating motor torque–speed characteristics, linkage geometry, power transmission, and friction. These models guided a redesign from a gear train to direct crank-driven Jansen linkages and a simpler chassis.

Compared with the initial design, the redesign reduced mass by **29.65%**, halved the number of chassis components, and increased stride length by **33.34%**. Predicted travel distance increased from **8.19 m to 11 m**, approximately 34%; this is a model prediction, not a measured distance.

{% include figure.liquid path="assets/img/crabbot-prototype.jpg" class="img-fluid rounded" alt="CrabBot physical prototype mid-stride" caption="The physical prototype mid-stride." %}
