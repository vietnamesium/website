---
layout: page
title: Hexapod
description: An 18-DOF robot, from personal prototype to a funded club project.
img: assets/img/hexapod.jpg
importance: 1
related_publications: false
---

{% include figure.liquid path="assets/img/hexapod.jpg" class="img-fluid rounded" alt="Hexapod" %}

**Mechanical design lead · Princeton Robotics Club**

What began as a self-directed summer project grew into a funded Robotics Club initiative: an 18-degree-of-freedom hexapod operated by a Raspberry Pi and an RF controller.

I developed the assembly in Fusion 360 and introduced gait simulation in Gazebo. For the club-funded iteration, I reduced the weight of the 3D-printed body while maintaining its structural integrity, and redesigned the feet for tactile sensors and rubber tips.

The tactile sensors were intended for contact and slip detection; LiDAR-based autonomous navigation remains a future development direction.

{% include figure.liquid path="assets/img/hexapod-cad.jpg" class="img-fluid rounded" alt="Hexapod mechanical design in CAD" caption="The second iteration of the mechanical assembly." %}

{% include figure.liquid path="assets/img/hexapod-gait.jpg" class="img-fluid rounded" alt="Hexapod gait simulation in Gazebo" caption="Exploring gait behavior in Gazebo." %}
