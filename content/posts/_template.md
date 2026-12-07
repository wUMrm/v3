---
# Copy this file, rename it (e.g. picoctf-2026-babyrop.md) and remove the leading "_".
# The filename becomes the URL: /posts/picoctf-2026-babyrop
title: "picoCTF 2026 — babyrop"
category: writeups          # writeups | team-log | guides | archive
date: 2026-01-31            # YYYY-MM-DD, used for sorting (newest first)
excerpt: "Classic ret2libc with a twist."
tags: [writeup, pwn]        # optional
author: your-handle         # optional
draft: false                # set to true to hide the post
---

## Challenge

> **Category:** pwn · **Points:** 300 · **Solves:** 42

Short description of the challenge.

## Solution

Explain the idea, then show the exploit:

```python
from pwn import *

p = remote("chall.example.com", 1337)
p.sendline(b"A" * 40 + p64(0xdeadbeef))
p.interactive()
```

## Flag

`flag{example_flag}`

Images go in `/public/posts/<slug>/` and are referenced like this:

![diagram](/posts/picoctf-2026-babyrop/diagram.png)
