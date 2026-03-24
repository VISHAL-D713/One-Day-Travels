# Project Overview — Interactive Travel Experience (GSAP + UI Experiments)

This project is a front-end exploration focused on building an immersive, animation-heavy travel interface. It brings together multiple UI patterns and animation techniques to create a visually engaging experience centered around categories like **Forts, Adventures, One Day Camps, and Inter-State Trips**.

---

## What this project explores

### 1. Horizontal Scroll Experience

Instead of traditional vertical scrolling, a section of the website converts vertical scroll into horizontal movement using **GSAP ScrollTrigger**.

* Each panel takes full screen width
* Scroll is pinned and translated into smooth horizontal motion
* This creates a storytelling-style navigation across categories

---

### 2. Sticky / Pinned Animations

Certain sections stay fixed while content animates within them.

* Achieved using `pin: true` in GSAP
* Allows controlled animation timelines tied directly to scroll
* Used to highlight key sections and transitions

---

### 3. Infinite Moving Strip (Marquee Effect)

A continuously moving text strip showcases categories like Forts, Camps, etc.

* Built using pure CSS (no JavaScript required)
* Uses duplicated content for seamless looping
* Smooth linear animation for uninterrupted motion

---

### 4. Transparent Card UI

Cards are styled with a semi-transparent look to create a layered visual effect.

* Designed to blend with background imagery/video
* Focus on minimal borders, subtle contrast, and readability
* Includes overflow handling with custom scrollbar behavior

---

### 5. GSAP (GreenSock Animation Platform) Usage

GSAP is the backbone of all animations in this project.

* ScrollTrigger for scroll-based animations
* Timeline control for sequencing effects
* Smooth, performance-optimized transitions

---

### 6. Experimentation Approach

This project is not just about a final product, but about testing:

* Different animation patterns
* Layout behaviors (horizontal vs vertical)
* Visual hierarchy with large typography
* Performance trade-offs in animation-heavy UI

---

## Important Viewing Note

For the best experience:

> View this website on a desktop browser at **67% zoom**

The layout and animations are tuned specifically for that scale.
Media queries are present but not fully optimized, so behavior may vary on smaller screens or default zoom levels.

---

## Current Status

* Core animations implemented
* UI structure mostly complete
* Some responsiveness limitations exist
* Project is now being pushed to GitHub as a learning milestone

---

## Purpose of this project

This is a **learning-driven build**, focused on:

* Understanding GSAP deeply
* Building reusable animation patterns
* Practicing modern UI/UX interactions
* Preparing for more advanced projects (React / full-stack integration)

---

## Final Note

This project represents a transition phase —
from simply writing code
to **designing experiences using code**.

More refinement, optimization, and scalability improvements can be added in future iterations.
