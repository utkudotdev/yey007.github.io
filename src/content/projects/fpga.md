---
title: CNN Accelerator (Cornell Electric Vehicles)
link: https://github.com/cornellev/cnn-accelerator
order: 0
image: ../images/cnn_arch.png
imageAlt: The rough architecture of our streaming CNN accelerator.
imageStyle: object-scale-down
---

Most recently on Cornell Electric Vehicles, I have been working with the electrical subteam on accelerating inference for the autonomy subteam's CNNs, which we use for vision tasks like road segmentation. We are designing a hardware accelerator targeting FPGAs, specifically the Kria KV260. I implemented our model quantization pipeline, which quantizes PyTorch CNNs to INT8 and makes optimizations like layer fusion. I also helped implement the state machine for our streaming convolution units, which we hooked together to run our MNIST network in simulation!

We're now working on a new architecture that can generalize to more networks, including those where the weights and activations do not fit in on-chip BRAM. We also hope to deploy our MNIST network on hardware soon!
