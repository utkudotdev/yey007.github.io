---
title: Collective Embodied Intelligence (CEI) Lab
link: https://cei.ece.cornell.edu/
order: 1
image: ../images/saw.png
imageAlt: The SAW robot I work on. It has two flexible 3D printed waves that it can move with its motors.
---

I've worked on multiple projects at the CEI lab, including the small robot you see in the image. These are Sinusoidal Actuated Wave (or Single-Actuator Wave? Though ours are not single-actuator.) robots. They can use their wave-shaped bodies to modify granular terrain and build mounds, dig holes, or burrow. My work was mostly about getting these robots to collaborate. To this end, I worked on embedded signal processing to passively infer the state of another robot (such as the frequency of its waves or its location) using just a microphone. I enjoyed working within the constraints of an embedded environment. For example, I had to write my own custom fixed-point FFT with Chebyshev approximation for sin and cosine to get reasonable performance out of our Cortex-M0+, which doesn't have an FPU. I also touched on some PCB design to integrate the microphone amplifier into the main robot PCB.

More recently, I worked on software for field robots, specifically robot boats designed for environmental DNA (eDNA) sampling on lakes. I built a large part of the software stack, including a custom radio protocol for reliable and lightweight communication under interference. My stack also includes localization with GPS and RTK, sensor data logging, and an intuitive web interface. We recently deployed a prototype in the Adirondacks.
