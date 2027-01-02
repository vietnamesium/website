---
title: "Lightweight wing"
description: "A 1.76-lb wing that supported a 355-lb test load."
order: 4
subtitle: "Final project for the Engineering Design course (MAE 321) · May 2025"
introduction: "As the culmination of the Engineering Design course (MAE 321), my team designed and manufactured a lightweight wing capable of withstanding a 95.5-lb downward tip load while minimizing mass and deflection under geometric and material constraints."
cover: "../../../assets/img/wing.jpg"
alt: "Assembled wing with a silver skin riveted over the orange bulkheads"
coverCaption: "Fully assembled wing (skin)"
figures:
  - src: ../../../assets/img/wing-without-skin.png
    alt: "Orange bulkheads spaced along the aluminum beam before the skin was attached"
    caption: "Partially assembled wing (no skin)"
    wide: true
  - src: ../../../assets/img/wing-analysis.jpg
    alt: "Displacement plots showing the wing bending most at the loaded tip"
    caption: "Final assembly displacement analysis"
    wide: true
  - src: ../../../assets/img/wing-partial-fea.png
    alt: "Finite element model of the beam and bulkheads without the wing skin"
    caption: "FEA on partially constructed wing"
    wide: true
  - src: ../../../assets/img/wing-load.jpg
    alt: "Wing tip deflection plotted against applied load in pounds"
    caption: "Experimental load-deflection data points"
  - src: ../../../assets/img/wing-after-loading.png
    alt: "Bent wing still clamped in the test fixture after loading"
    caption: "Wing after loading"
---

I co-led structural design and manufacturing. Using PTC Creo, we iteratively optimized the aluminum beam, the geometry and number of bulkheads, the skin, and the riveted connections through stress, displacement, buckling, and sensitivity analyses. We fabricated the components using CNC machining, waterjet cutting, and 3D printing.

## Physical load testing

- **1.76-lb total wing weight**
- **355-lb maximum supported load** ($F_{\mathrm{test}}$)
- **3.7× the required load capacity**

$$
\frac{F_{\mathrm{test}}}{F_{\mathrm{required}}}
= \frac{355\,\mathrm{lbf}}{95.5\,\mathrm{lbf}}
\approx 3.72
$$
