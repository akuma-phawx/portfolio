---
title: VPP Yachting
summary: A fast, static website for a family-run sailing charter in Greece and its yacht Spyros, a 2022 Beneteau Oceanis 51.1.
role: Design & development
period: '2026'
stack: [Astro, TypeScript, Web3Forms, DigitalOcean]
color: '#C9A7FF'
repo: https://github.com/akuma-phawx/vppyachting
cover: ./cover.jpg
gallery:
  - src: ./yacht-page.jpg
    alt: The yacht page with specs, cabin layout and booking card
  - src: ./spyros-side.jpg
    alt: Spyros under sail
  - src: ./cockpit.jpg
    alt: The cockpit
  - src: ./saloon-wide.jpg
    alt: The saloon
  - src: ./bay.jpg
    alt: Anchored in a quiet bay
order: 3
---

VPP Yachting is a family-run sailing charter in Greece with one boat: *Spyros*, a 2022 Beneteau Oceanis 51.1 that sleeps up to 12 guests in five cabins. The old website was a heavy WordPress install that was slow, hard to update and expensive to host. I rebuilt it from scratch.

## What I built

- **A fully static site with Astro.** No server and no database, so it's fast, secure and free to host on DigitalOcean's static tier.
- **Home page:** an aerial hero shot, the yacht's specs, services, a photo gallery, the charter film and destinations.
- **Yacht page:** full specs, the cabin layout, extras, a booking card and a lightbox gallery.
- **Enquiry form** that emails the family directly through Web3Forms. No backend needed.
- **One place to edit everything.** Phone numbers, prices, specs and services live in a single config file, so the family can update the site without touching the pages.
- **Images handled at build time.** Astro resizes the photos and converts them to WebP automatically.

## Why it matters

A charter business lives or dies by how the boat looks on a phone screen at 11 p.m. when someone is planning their summer. The new site loads quickly, shows the boat properly and makes it one tap to get in touch.

## Status

Built and ready to deploy. The domain moves over from the old hosting next, keeping the business email untouched.
