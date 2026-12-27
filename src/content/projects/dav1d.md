---
title: dav1d-fpga
link: https://github.com/cornellev/cnn-accelerator
order: 2
image: ../images/rick_decode.png
imageAlt: The rough architecture of our streaming CNN accelerator.
---

For our ECE 5760 final project, my group built a functional hardware "accelerator" for AV1 decoding. Accelerator in quotes because... it was pretty slow. But it worked! We designed a core to do a discrete cosine transform (DCT) based on the AV1 spec and used six of them in parallel on our FPGA. We hooked up a new backend in dav1d, a popular AV1 decoder, that sent DCT blocks to the FPGA for the transform. The frame you see on the right was decoded by our hardware.
