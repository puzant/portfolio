---
id: "413afb90-4c0b-8072-89bc-dea1cef1c57f"
slug: "cara-expert"
title: "Cara - Making at-home beauty effortless to book"
description: "A booking platform for vetted beauty artists in the UAE."
cover: "/case-studies/cara-expert.png"
published: "2026-11-09"
order: 2
---

# Cara expert Case Study

**A booking platform for vetted beauty artists in the UAE.**

I was the frontend developer on a small team building Cara: a site where customers discover artists and curated looks, check live availability, and book a service to their door.

---

## At a glance

- **Role:** Frontend Developer (React)
- **Team:** Product, design, backend
- **Timeline:** ~2 months
- **Stack:** React 19, Vite, Tailwind CSS 4, React Router, TanStack Query, Axios, Stripe Checkout
- **Scope:** Public site, discovery, booking, payments, and account area

---

## The problem

Cara Expert is salon-grade beauty at home. The site had to make that promise believable - customers are inviting artists into their home - and make booking feel effortless. Three things mattered: **trust**, **choice**, and **conversion**.

---

## What I built

- **Artist and look discovery** with filters and infinite scroll, so the catalogue stays fast as it grows
- **Live availability** - customers pick a date and only then fetch that artist's open slots
- **A four-step booking flow** (service -> date & time -> address -> confirm) with a running summary and a draft that survives refreshes
- **Deep-linked booking** - "Book Now" on a look lands on the right artist with that service already selected
- **Stripe-powered checkout** - bookings hand off to Stripe's hosted payment page, then return to a server-verified confirmation screen
- **Phone + PIN authentication** with encrypted credentials, plus a centralized token and session-expiry layer
- **Account area** - bookings, saved artists and looks, saved addresses, settings, and loyalty points
- Responsive layouts, loading and empty states, and toast feedback throughout

---

## How I approached it

**Design system first.** I turned the brand - editorial serif, deep purple, soft lilac - into reusable Tailwind patterns so the site stayed consistent as it grew from a landing page into a full product.

**Routes around real journeys.** Pages are feature-based and lazy-loaded, with authenticated areas behind a route guard. Cart and booking state live in focused context providers rather than one oversized page component.

**Data fetching as infrastructure.** A single configured Axios instance and TanStack Query handle caching, refetching, mutations, and auth - so each screen stays focused on the interface.

---

## Payments and confirmation

The frontend never touches card data. When a booking is submitted, the API returns a **Stripe Checkout URL** and the customer pays on Stripe's hosted page. The backend confirms the payment and appointment, then redirects the customer back to the frontend.

The success screen reads the `appointment_id` from the URL, fetches the appointment from the API, and only then renders the confirmed services, artist, and total. That extra fetch matters: the screen reflects the **server's confirmed record**, not optimistic client state. The same redirect contract supports a failure/cancel path that sends the customer back to their booking with a clear next step.

---

## Hard parts

- **Keeping a booking alive across four steps.** A booking context backed by `sessionStorage`, scoped to the artist, survives refreshes without leaking between artists.
- **Making deep links feel native.** Arriving with `?book=1&service=<id>` opens the modal and preselects the service exactly once, then cleans the URL.
- **Handling auth in one place.** Axios interceptors attach the token and clear the session on expiry, instead of every component doing its own checks.
- **Keeping an editorial design usable on mobile.** I rebuilt each section mobile-first and simplified decoration where it got in the way.
- **Trusting a payment redirect.** A success URL can be opened by anyone, so the confirmation page verifies the appointment against the API before showing a booking as confirmed.

---

## The result

- A complete, responsive journey from first impression to confirmed booking
- Consistent brand expression across marketing, discovery, and account pages
- Reusable patterns that made later features faster to ship

Live site: [cara.expert](https://cara.expert/)

---

## Building something similar?

I help teams and founders ship polished products - booking flows, marketplaces, and service platforms.

**Let's talk:** pbakjejian@hotmail · [https://puzant.netlify.app/](https://puzant.netlify.app/)
