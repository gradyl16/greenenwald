---
title: Picking Pin Tumbler Locks
description: Physical security counts too! An introduction to locksport, how pin tumbler locks work, and why a manufacturing tolerance is all it takes to open one.
date: "2026-12-13"
tags: [physical security, locksport]
---

Locksport is the hobby of defeating locks for fun, the same way a CTF is breaking software for fun. It is a surprisingly good way to build security intuition: a lock is a small, physical authentication system, and picking one is an exercise in exploiting the gap between how it was designed and how it was manufactured.

Before anything else, the two rules every locksport community lives by:

> Never pick a lock you do not own. Never pick a lock that is in use.

## How a Pin Tumbler Lock Works

The pin tumbler is by far the most common lock design, found in nearly every front door and padlock. It has two main parts:

- the **plug**, the cylinder you put the key into, which turns to open the lock
- the **housing**, which surrounds the plug and holds it in place

Drilled through both of them is a row of pin stacks. Each stack has a **key pin** on the bottom, which touches the key, and a **driver pin** on top, pushed down by a **spring**. With no key inserted, the driver pins sit partly in the plug and partly in the housing, blocking the plug from turning.

The gap between the plug and the housing is called the **shear line**. The right key lifts every pin stack to exactly the height where the split between key pin and driver pin lines up with the shear line. With nothing crossing that line, the plug is free to turn.

## The Flaw: Nothing Is Perfect

In an ideal lock, every pin hole would be drilled in a perfectly straight line. In a real lock, the holes are slightly offset from each other, by fractions of a millimeter, because of manufacturing tolerances.

That imperfection is the whole attack. If you apply a light turning force to the plug, it rotates a tiny amount until one pin stack, the one whose hole is most out of line, gets pinched between the plug and the housing. That pin is called the **binding pin**, and it is the only pin that matters right now.

## Single Pin Picking

Single pin picking exploits the binding pin one step at a time. There are alternative methods, like raking, which kinda just brute force the lock with a tool that vaguely resembles a key combing the pin stacks until they (hopefully) align. For single pin picking, you need two tools:

- a **tension wrench**, which goes into the keyway and applies that light turning force
- a **pick**, usually a short hook, which pushes individual pins up

The loop looks like this:

1. Apply light tension with the wrench in the correct direction.
2. Probe the pins with the pick until you find the one that feels stiff. That is the binding pin.
3. Lift it slowly until the driver pin clears the shear line. You will feel a small click, and the plug will rotate very slightly.
4. The pin is now **set**: the plug's rotation holds the driver pin up in the housing.
5. That slight rotation causes a new pin to bind. Find it, and repeat.

Once the last pin is set, the plug turns completely and the lock opens. I often see advice that light tension is preferable to heavier tension. The argument posits that too much force binds every pin at once, so none of them will set. My experience has always been that applying as much force as possible while only binding a single pin is ideal. You get more feedback, and the experience feels much more manageable when you're not second guessing yourself at each pin, which results in restarts. That said, I am still relatively new to lockpicking, so take my advice with a grain of salt.

## Security Pins

Manufacturers know about their weaknesses, so better locks use **security pins** to fight back. The most common is the **spool pin**, a driver pin with a narrow waist. When the waist reaches the shear line, the plug rotates noticeably further than a normal set, which feels like progress. This is called a **false set**. Pushing the spool the rest of the way causes the plug to rotate slightly _backward_, called counter-rotation, and you have to ease off the tension just enough to let it through without dropping the pins you have already set. These can be a real pain to learn when you're just starting out.

Another popular kind of security pin is the **serated** pin. As the name suggests, this is a driver pin that has ridges carved into rings around the base. The idea behind this one is that pickers will get a false set when one of the three rings reaches the shear line. It's often tricky to determine when the pin is properly set. This is especially true with longer driver pins that can cause **oversetting**, a phenomenon in which the key pin pushes the driver pin above the shear line, leaving the key pin as a blockage for plug rotation.

## Why Bother?

Beyond being a satisfying puzzle, locksport is a great reminder that security is only as strong as its implementation. That is, a theoretically perfect design fails with a faulty system. A lock with a million possible key combinations can fall to a two-minute attack that ignores the combinations entirely and goes after the manufacturing process. That should sound familiar to anyone who has exploited a timing side channel or a sloppy parser. The physical world has bugs, too -- keep an eye out.
