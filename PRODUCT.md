# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Current students at Normanhurst Boys High School. They come to look something up: what an elective involves, which HSC courses add up to enough units, which club fits them, what's on this term, or today's bell times. Read on phones (quick checks between classes) and laptops (planning at home or in class) about equally.

## Product Purpose
A student guide to everything at Normanhurst: subjects, electives, clubs, sport, study tips, events and FAQs in one place, written by students for students. Success is a student finding the answer quickly and trusting it.

## Positioning
Student-run and unofficial. It's written from a student's point of view, with the practical detail the official channels leave out. It is not endorsed by the school and must not look or read like an official school website.

## Operating Context
- Static site hosted on GitHub Pages (https://fandagong.github.io/NBHSwiki/); pushing to `main` redeploys.
- Plain HTML/CSS/JS, no build step. One file per page: `index.html`, `electives.html`, `hsc.html`, `clubs.html`, `study.html`, `events.html`, `faq.html`.
- Shared header, footer, dark mode and site search in `assets/site.js`; styles in `assets/style.css`.

## Capabilities and Constraints
- Site-wide search on the home page, fed by elements marked `data-search`.
- HSC unit calculator (`assets/calculator.js`) on the Year 11 & 12 page.
- Club filters driven by `data-when` and `data-vibe` attributes.
- Light and dark themes, remembered between visits.
- Bell times (including Period 6 and Wednesday times) on the home page.
- Content is maintained by students editing HTML directly, so structures must stay easy to edit by hand.

## Brand Commitments
- Name: "Normanhurst Wiki".
- Voice: friendly, plain, student-to-student.
- Independence: no school crest, official branding or wording that implies the school endorses it.

## Evidence on Hand
Real content across all seven pages (electives, HSC courses, clubs, study tips, events, FAQ, bell times). No testimonials, usage figures or official endorsements exist; future work must not invent them.

## Product Principles
1. Answers first: a student should find what they came for in seconds, on any device.
2. Trustworthy, not official: accurate and clear, but clearly student-made.
3. Easy to maintain: any student can update content by editing plain HTML.
4. Works equally well on phones and laptops.
