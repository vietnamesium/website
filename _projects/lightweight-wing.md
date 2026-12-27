---
layout: page
title: Lightweight wing
description: A 1.76-lb wing that supported a 355-lb test load.
img: assets/img/wing.jpg
importance: 2
related_publications: false
---

I co-led structural design and manufacturing for our MAE 321 team in May 2025. Our team designed and manufactured a lightweight wing to withstand a 95.5-lbf downward tip load while minimizing mass and deflection under geometric and material constraints.

{% include figure.liquid path="assets/img/wing.jpg" class="img-fluid rounded" alt="Lightweight wing" %}

Using PTC Creo, we optimized the aluminum beam, bulkheads, skin, and riveted connections through stress, displacement, buckling, and sensitivity analyses. We fabricated the components using CNC machining, waterjet cutting, and 3D printing.

The finished wing weighed **1.76 lb**. In testing, it supported a load of $$F_{\mathrm{test}} = 355\,\mathrm{lbf}$$, about **3.7 times** the required load.

$$
\frac{F_{\mathrm{test}}}{F_{\mathrm{required}}}
= \frac{355\,\mathrm{lbf}}{95.5\,\mathrm{lbf}}
\approx 3.72
$$

{% include figure.liquid path="assets/img/wing-analysis.jpg" class="img-fluid rounded" alt="Wing finite element displacement analysis" caption="Simulation informed the structural design." %}

{% include figure.liquid path="assets/img/wing-load.jpg" class="img-fluid rounded" alt="Measured load and deflection for the wing" caption="Experimental load–deflection measurements." %}
