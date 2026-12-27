---
layout: page
title: Hexapod
description: An 18-DOF robot, from personal prototype to a funded club project.
img: assets/img/hexapod.jpg
importance: 1
related_publications: false
---

I led mechanical design for the Princeton Robotics Club’s hexapod. I started the robot as a summer project before the club funded its development. A Raspberry Pi and a radio controller operate its 18 degrees of freedom.

{% include figure.liquid path="assets/img/hexapod.jpg" class="img-fluid rounded" alt="Hexapod" %}

I developed the assembly in Fusion 360 and introduced gait simulation in Gazebo. For the club-funded iteration, I reduced the weight of the 3D-printed body while maintaining its structural integrity, and redesigned the feet for tactile sensors and rubber tips.

We planned to use tactile sensors to detect contact and slipping. Autonomous navigation with LiDAR remains a future goal.

{% include figure.liquid path="assets/img/hexapod-cad.jpg" class="img-fluid rounded" alt="Hexapod mechanical design in CAD" caption="The second iteration of the mechanical assembly." %}

{% include figure.liquid path="assets/img/hexapod-gait.jpg" class="img-fluid rounded" alt="Hexapod gait simulation in Gazebo" caption="Exploring gait behavior in Gazebo." %}
