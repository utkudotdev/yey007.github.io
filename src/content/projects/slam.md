---
title: Collaborative SLAM Backend
link: https://github.com/utkudotdev/colab-slam
order: -1
image: ../images/slam.png
imageAlt: Result of collaborative mapping using SLAM.
imageStyle: object-scale-down
---

For my MAE 6870 final project, I implemented a landmark-based distributed SLAM backend. It allows multiple robots to map out an area, each building their own local map of areas they have visited, while still ensuring all robots converge to one global solution. The key behind the algorithm is consensus ADMM (Alternating Direction Method of Multipliers), which allows optimization problems to be decomposed into a part that can be solved locally on each robot and an averaging consensus step, where shared optimization variables are synchronized. The plot shows multiple robots localizing themselves and mapping the location of landmarks together. You can read my final report [here](https://github.com/utkudotdev/colab-slam/blob/main/paper.pdf) if you want to learn more!
