# CODA — Project Context (Reference for Future Tasks)

This file summarizes what **CODA** is and how it relates to the broader system. Use it when working on this repo so decisions stay aligned with the vision.

---

## What CODA Is

**CODA** is an **AI-first mobile detailer** — a premium mobile car detailing brand (and eventually operations) where **the AI agent is the primary interface** for running the business, not forms and dashboards.

- **Customer-facing brand**: **CODA Miami** — premium mobile car detailing in Miami (Brickell, Coral Gables, Coconut Grove, Key Biscayne, Aventura, etc.). Target: luxury vehicle owners who expect perfection and effortless experience.
- **Operational engine**: Powered by **WashAI** (see below). The public brand is premium, tech-forward, and effortless; the AI/ops layer is largely invisible to the customer.

**“AI-first”** means: you talk to the AI to run the business (book jobs, manage customers, send invoices, handle reminders). Dashboards are for monitoring, not for manual data entry. Automation is proactive (heartbeat, reminders, re-engagement), not reactive.

---

## WashAI / OpenClaw (Relevant External Context)

The operational backend lives in **WashAI** (`/home/diego/WashAI`). Key concepts:

| Concept | Role |
|--------|------|
| **OpenClaw agent** | Central AI (Claude). You interact via chat; it uses tools to act on the business (bookings, CRM, invoices). |
| **Skills** | Markdown files (`skills/*.md`) that define agent behavior per function: lead capture, booking, comms, CRM, dispatch, upsell. Portable, version-controlled. |
| **Memory** | Per-customer Markdown files, updated after each interaction. Injected into context so the agent remembers history and preferences. |
| **Heartbeat** | 24/7 background automation: briefings, reminders, re-engagement, invoice checks. |
| **Data layer** | FastAPI backend: customers, vehicles, services, bookings, invoices (SQLite/Postgres). |

So: **WashAI** = invisible engine (scheduling, CRM, AI, automation). **CODA** = the brand and customer experience that sits on top of it.

---

## This Repo (CODA)

- **Purpose**: CODA Miami’s **marketing site** and related brand assets. Premium positioning, Miami-specific, conversion-focused.
- **Tech**: React, Vite, Tailwind. Single-page site: Hero, Services, How It Works, Gallery, About, Contact.
- **Logic**: Keep minimal. CODA is presentation and form submission only. All booking, update, and messaging logic (validation, conflict checks, confirmations, CRM) lives in WashAI. The site sends one payload to WashAI; WashAI does the rest.
- **Future**: The booking form will POST to a WashAI public endpoint (e.g. `/api/public/booking-request`). Optional chat widget can call WashAI’s agent. The site should feel like the front door to an AI-first detailer: premium, precise, effortless.

---

## Brand Pillars (Short)

1. **Immaculate results** — Meticulous, multi-step detailing; guaranteed.
2. **Effortless experience** — Fast booking, we come to you, proactive communication.
3. **Obsessive precision** — In product, process, and systems (including AI/automation).

**Tone**: Confident, warm, modern, Miami. Not discount, corporate, or generic.  
**Visual**: See `brand-strategy.md` for full identity (colors, typography, logo direction).

---

## Reference Paths

- **WashAI (ops/agent)**: `/home/diego/WashAI` — README, backend, skills, OpenClaw architecture.
- **Brand strategy (this repo)**: `brand-strategy.md` — positioning, personas, visual identity, competitors.
- **Agent/brand prompt (this repo)**: `washai-brand-agent-prompt.md` — prompt for market research, branding, and web work.

When in doubt: CODA is the **AI-first mobile detailer** brand; WashAI is the **engine** that makes that possible behind the scenes.
