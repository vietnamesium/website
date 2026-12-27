---
title: "Vision-guided waste sorter"
description: "A Raspberry Pi sorts waste using a camera and a servo."
order: 5
subtitle: "MakeCU hardware hackathon at Columbia University · November 2025"
introduction: "I designed the sorting mechanism and developed embedded software for a Raspberry Pi. I integrated a Pi Camera, ultrasonic sensing, and servo control to route waste automatically into trash or recycling bins."
cover: "../../../assets/img/waste-sorter.jpg"
alt: "Raspberry Pi, camera module and breadboard wired together on a workbench"
coverCaption: "Raspberry Pi and camera assembly"
figures:
  - src: ../../../assets/img/waste-sorter-assembly.png
    alt: White rotating divider and ultrasonic sensor above the sorting bin
    caption: The servo moves the divider to direct each item into the appropriate bin.
---

I built and trained a PyTorch computer vision model on a labeled waste dataset, achieving **99.8% classification accuracy**. I integrated the model into the Raspberry Pi vision pipeline.

I used Python and OpenCV to process images from the camera. The classifier identified each item as trash or recycling, and the Raspberry Pi used that prediction to control the servo.
