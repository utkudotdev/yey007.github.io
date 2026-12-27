---
title: Geometry, Design, and Control (GeoDesiC) Lab
link: https://geodesic.mae.cornell.edu/
order: -1
image: ../images/trajectory_astrobee.gif
imageAlt: A trajectory tracking demo plot for the Astrobee system using symmetry-accelerated backpropagation through time (BPTT).
mainImage: ../images/geodesic_logo.svg
mainImageAlt: The GeoDesiC lab logo.
imageStyle: object-scale-down
---

My research in the GeoDesiC Lab is on studying symmetry in dynamical systems and applying symmetry to new control problems to make them easier to solve. Broadly, symmetry is the idea that certain system states are "the same" when solving a control problem. For example, when developing a tracking controller for a drone, the world-space position of the drone and the reference are not relevant, only their difference is. When learning a tracking controller with reinforcement learning, we can use this fact to train a policy that is _invariant_ to such transformations by giving the network an appropriate observation. The tracking controller for the Astrobee system in the plot to the right was trained this way, though with a more general symmetry quotienting the entire pose.

Generally, we find that forcing an invariant policy when we know it is optimal improves sample efficiency and converges to a better policy. It can also have minor side benefits, like slightly improving memory consumption for algorithms like backpropagation through time (BPTT), which I used for the plot.

Most recently, I am exploring using symmetry to accelerate neural CBF training (you can read more about neural CBFs in the section on my work at Lincoln Labs!). As it turns out, when the safe set permits, neural CBFs can be trained in a lower dimensional space and "lifted" to produce CBFs on the full state space. This seems to bring the same sample efficiency and performance benefits as using symmetry with tracking controllers. Sample efficiency is especially important with multi-agent CBFs, which take a long time to train, so that's what I'm exploring now!
