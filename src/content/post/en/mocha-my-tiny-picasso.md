---
id: 'mocha-my-tiny-picasso'
title: 'Mocha: My Tiny Picasso'
description: 'Lately I''ve been tinkering with AI models all the time. This time I got the urge to go and build an image generation model...'
date: 2026-11-07
tags: ['Python', 'AI', 'programming']
author: 'pixelatedboy' 
toc: true
---

For a few months now I've basically been messing around with AI models a lot. I've built plenty of models, which I'll talk about more in future posts.
And this time I went and built a generative image model, which, honestly, turned out to be a pretty cool experience.

---

## Architecture

First I did some research and found a family of models called `VAE`, or `Variational Auto Encoder`. They work like this: an Encoder compresses the image from its original size down to our Latent Size, and then a Decoder comes in and turns that latent back into an image.
At first I wanted to go with this same architecture. But I concluded it wasn't good. I tested it myself. The images were blurry. In short, I didn't like it.
After searching a bit more, I came across the `Diffusion` architecture, which you could say many of today's image generation models are based on (with a few small changes compared to the classic version).
I used the classic version, which is the plain old UNet, together with **Cross Attention** and a **T5 Small** model to encode the prompt.

Here's how my model works: first, a VAE turns the input noise into a latent. Next, the prompt is encoded with T5. Then Diffusion runs in that numerical representation, and after this step we use the VAE to turn the resulting latent into an image, and feed that image to a Super Resolution model to scale it up to larger dimensions.

![Mocha Architecture](../../../assets/images/mocha-architecture.png)

---

## How did I train it?

Well. Since I didn't have a decent GPU at hand and Colab was my only option, I had to limit myself to a few million parameters (the first version had 9 million parameters). So I decided to teach it just one image style, and what's better than anime?
I trained it and it was amazing. Honestly, I got really excited myself.
Since it was a single style, it could generate it well.

---

Generative models are really cool things. Especially when you train one from scratch yourself and get to see the output...
