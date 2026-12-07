---
title: "Example CTF 2026 — tiny-exponent"
category: writeups
date: 2026-02-21
excerpt: "RSA with e = 3 and no padding: just take a cube root."
tags: [writeup, crypto]
author: wumrm
---

## Challenge

> **Category:** crypto · **Points:** 150 · **Solves:** 134

We are given `n`, `e = 3` and a ciphertext `c`. The source shows the message is encrypted with textbook RSA, with no padding.

```python
m = bytes_to_long(flag)
c = pow(m, 3, n)
```

## Idea

If `m^3 < n`, the modular reduction never happens, so `c = m^3` exactly, and we can recover the message with an integer cube root. No factoring needed.

## Solution

```python
from gmpy2 import iroot
from Crypto.Util.number import long_to_bytes

c = int(open("output.txt").read().split("c = ")[1])
m, exact = iroot(c, 3)
assert exact
print(long_to_bytes(m).decode())
```

## Flag

`flag{cub3_r00ts_4r3_und3rr4t3d}`

## Takeaways

Always use proper padding (OAEP). Small exponents are fine *only* with padding.
