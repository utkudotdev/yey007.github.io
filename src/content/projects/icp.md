---
title: Iterative Closest Point (Cornell Electric Vehicles)
link: https://github.com/cornellev/icp
order: 4
image: ../images/icp_result.png
imageAlt: Point-to-point matching visualization for ICP. Blue points are matched to red points according to the green lines.
---

On the autonomy subteam of Cornell Electric Vehicles, I worked on Iterative Closest Point (ICP), which is a class of algorithms for aligning point clouds. I worked on our in-house ICP library, which involved both deep research into existing algorithms and hacking together new ways to improve convergence. The image to the right show how the algorithm matches points in the scan based on distance and other metrics (like local feature similarity). ICP is important for LiDAR-based localization, which I also implemented on our "mini-car" test beds.
