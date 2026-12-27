---
title: "Hexapod"
description: "An 18-DOF robot, from personal prototype to a funded club project."
order: 1
subtitle: "Princeton University Robotics Club project"
introduction: "What began as a self-directed summer project evolved into a funded Robotics Club initiative. My initial objective was to design and build an 18-DOF hexapod operated by a Raspberry Pi and an RF controller."
cover: "../../../assets/img/hexapod-v1.jpg"
alt: "First hexapod prototype with the servo wiring exposed above the black chassis"
coverCaption: "Hexapod v1 physical prototype"
figures:
  - src: ../../../assets/img/hexapod-v1-cad.png
    alt: "Black six-legged chassis with open mounting slots and curved feet"
    caption: "Hexapod v1 CAD model"
    wide: true
  - src: ../../../assets/img/hexapod-cad.jpg
    alt: "White hexapod with six articulated legs in a CAD render on a green background"
    caption: "Hexapod v2 CAD model"
  - src: ../../../assets/img/hexapod.jpg
    alt: "Assembled hexapod with a white body and black servos on a workbench"
    caption: "Hexapod v2 physical prototype"
  - src: ../../../assets/img/hexapod-rviz.jpg
    alt: "Color-coded hexapod joints and joint position controls in RViz"
    caption: "Hexapod joint visualization in RViz"
  - src: ../../../assets/img/hexapod-gait.jpg
    alt: "Simulated hexapod with its six legs extended over a grid in Gazebo"
    caption: "Gazebo gait simulations"
---

As the mechanical design lead, I developed the assembly in Fusion 360 and introduced robotic simulation using Gazebo. For the club-funded iteration, I reduced the weight of the 3D-printed body while maintaining its structural integrity and redesigned the feet to incorporate tactile sensors for contact and slip detection, along with rubber tips for improved traction.

Future development would include integrating LiDAR for autonomous navigation.
