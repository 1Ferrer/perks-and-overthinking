---
title: "Finite Differences and the Ghost of Continuity"
date: "2026-04-18"
excerpt: "Approximating derivatives on discrete data feels like cheating. Until you realize calculus was always an approximation too."
tag: technical
---

The first time I implemented finite differences for option pricing, I felt like I was doing something slightly illegal.

You take a function you don't have analytically — just a table of values — and you pretend the difference between two adjacent points is the derivative. It works surprisingly well. But it bothered me for a while.

## Why it bothered me

Calculus is built on limits. The derivative is defined as the limit of a difference quotient as h → 0. Finite differences fix h at some small but nonzero value. You're stopping the limit before it gets there.

Every numerical methods textbook will tell you this introduces truncation error. And then they'll give you formulas to estimate how much error. And then they'll show you that for most practical purposes, the error is negligible.

But "negligible" is doing a lot of work there.

## Delta and Gamma

For options, the greeks are everything. Delta is the rate of change of option price with respect to the underlying asset price. Gamma is the curvature — the rate of change of Delta.

With discrete market data, you approximate them like this:

```
Delta ≈ (V(S+h) - V(S-h)) / (2h)
Gamma ≈ (V(S+h) - 2V(S) + V(S-h)) / h²
```

The central difference formula for Delta has error of order h². Meaning if you halve h, your error drops by a factor of four. That's the reassuring part.

The unsettling part is that h can never actually be zero. The market gives you discrete prices at discrete strikes. You work with what you have.

## What I actually think now

The ghost of continuity is useful. The limit is a conceptual tool that justifies the approximation. But the approximation is what runs.

In a way, all of applied mathematics is this: we use the continuous world to reason about the discrete one, and the discrete one to compute answers about the continuous world. The two never fully meet, and that's fine.

The error is manageable. The model is useful. And being honest about what the model is — an approximation, not a truth — keeps you from trusting it more than you should.
