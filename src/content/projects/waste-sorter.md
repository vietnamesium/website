---
title: "Vision-guided waste sorter"
description: "A Raspberry Pi sorts waste using a camera and a servo."
order: 5
introduction: "I worked on embedded systems and computer vision at the MakeCU hardware hackathon in November 2025. I designed a sorting mechanism and developed Raspberry Pi software integrating a Pi Camera, ultrasonic sensing, and servo control to route waste into trash or recycling bins."
cover: "../../../assets/img/waste-sorter.jpg"
alt: "Raspberry Pi and breadboard mounted on the waste sorter"
figures:
  - src: ../../../assets/img/waste-sorter-assembly.png
    alt: White rotating divider and ultrasonic sensor above the sorting bin
    caption: The servo moves the divider to direct each item into the appropriate bin.
---

I used Python and OpenCV to process images from the camera. A PyTorch classifier identified each item as trash or recycling, and the Raspberry Pi used that prediction to control the servo.
