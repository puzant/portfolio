---
id: "3edafb90-4c0b-8027-aa27-fe32c281f71e"
slug: "philips-chef-experience-dubai"
title: "Philips Chef Experience Dubai"
description: "Full-Stack Campaign Microsite"
cover: "/case-studies/philips-chef-experience-dubai.webp"
published: "2026-10-01"
order: 1
---

# Philips Case Study

**Full-Stack Campaign Microsite**

## Overview

Developed and deployed a full-stack microsite for a Philips promotional campaign in Dubai. Customers could register for a prize draw by submitting their details and uploading a purchase receipt, with the experience available in both English and Arabic.

I handled the entire implementation, from frontend and backend development to database integration, background processing, automated reporting and production deployment. The project was delivered in approximately one week.

## Technical Implementation

The application consisted of a React frontend and a Node.js/Express API, with SQLite used to store campaign submissions and associate uploaded receipts with each registration.

Key implementation details included:

- **Multilingual support:** English and Arabic localization across both the frontend and backend, including localized API validation errors.
- **Asynchronous email processing:** BullMQ was used to process confirmation emails in the background, preventing email delivery from blocking the registration flow.
- **Automated reporting:** Scheduled jobs generated Excel reports from campaign submissions and emailed them to a designated recipient.
- **Backend architecture:** An MVC-based Express API handled validation, submission processing and database operations.

## Deployment & Infrastructure

The frontend and backend were deployed separately under a dedicated domain:

- **Frontend:** `chefexperiencedubai.com`
- **Backend API:** `api.chefexperiencedubai.com`

I configured the domain, subdomain and Git repositories through Plesk, including automated code pulling and deployment.

## Technology Stack

| Frontend | Backend | Infrastructure |
| --- | --- | --- |
| React | Node.js, Express | Plesk |
| Tailwind CSS | SQLite, BullMQ | Git-based deployment |
| Axios, i18n | Nodemailer, i18n | Custom domain and subdomain |

## Outcome

Delivered a production-ready bilingual campaign microsite with receipt submissions, localized validation, background email processing and automated reporting.

The project demonstrates end-to-end ownership of a commercial web application, from implementation through deployment.
