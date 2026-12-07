---
title: "Getting started with CTFs"
category: guides
date: 2025-11-05
excerpt: "A short guide with the tools and resources we recommend to new members."
tags: [guide, resources]
author: wumrm
---

New to CTFs? This is the list we give to everyone who joins the team.

## What is a CTF?

A **Capture The Flag** competition is a set of security challenges. Each one hides a *flag*, a string like `flag{...}`. You find it, submit it, and earn points.

The most common categories are:

- **web**: vulnerable web applications
- **crypto**: broken or misused cryptography
- **pwn**: binary exploitation
- **rev**: reverse engineering
- **forensics**: files, memory dumps, network captures
- **misc**: everything else

## Tools

```bash
# a good starting toolbox
sudo apt install gdb python3-pip wireshark binwalk
pip install pwntools pycryptodome requests
```

- [CyberChef](https://gchq.github.io/CyberChef/) for encodings and quick transforms
- [Ghidra](https://ghidra-sre.org/) for reverse engineering
- [Burp Suite](https://portswigger.net/burp) for web

## Where to practise

- [picoCTF](https://picoctf.org/): perfect for beginners
- [OverTheWire](https://overthewire.org/wargames/): start with *Bandit*
- [CTFtime](https://ctftime.org/): calendar of upcoming competitions

> Don't be afraid to read write-ups. Everyone learns that way.
