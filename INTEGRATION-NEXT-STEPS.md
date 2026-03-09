# CODA ↔ WashAI: Next Steps for Seamless Functionality

This document outlines concrete steps to connect the CODA customer-facing site to WashAI operations so that leads and bookings flow into one system without the customer seeing any of the underlying tech.

**Default principle:** Rely on WashAI for all booking, update, and messaging logic. CODA keeps minimal logic — presentation and a single form POST only. No booking rules, conflict checks, or multi-step flows on CODA; those live in WashAI.

---

## Current State

| Layer | CODA (this repo) | WashAI |
|-------|------------------|--------|
| **Role** | Customer-facing marketing + booking form | Operations: CRM, bookings, agent, heartbeat, comms |
| **Form** | Contact/booking form submits → success message only (no backend call) | API has `POST /api/customers`, `POST /api/vehicles`, `POST /api/bookings` but no single “public” endpoint |
| **Data** | Form collects: name, phone, email, service, vehicle & location (free text) | Booking requires: `customer_id`, `vehicle_id`, `service_ids[]`, `booking_date`, `booking_time`, `address`, etc. |

WashAI does **not** yet expose a single “booking request” or “lead” endpoint. Creating a booking today requires: create Customer → create Vehicle → create Booking (with IDs). We **default to Path 1** so that all logic stays in WashAI and CODA only sends one payload.

---

## Path 1: Public booking-request endpoint (default)

**Goal:** One call from CODA that creates a lead (and optionally a full booking) in WashAI. All logic — validation, customer/vehicle/booking creation, conflict checks, confirmations — lives in WashAI. CODA only collects form data and POSTs once.

### 1.1 Add endpoint in WashAI

In WashAI backend, add something like:

- **`POST /api/public/booking-request`** (or `/api/lead`)

**Request body (example):**

```json
{
  "first_name": "Marco",
  "last_name": "Rivera",
  "email": "marco@example.com",
  "phone": "+13055551234",
  "address": "123 Brickell Ave, Miami, FL",
  "service_interest": "signature",
  "vehicle_info": "2022 Porsche 911, dark blue",
  "preferred_date": "2025-03-15",
  "preferred_time": "10:00",
  "notes": "Rear driveway, gate code 1234",
  "lead_source": "coda_website"
}
```

**Backend logic (pseudocode):**

1. Create or find **Customer** (e.g. match by email; if new, set `lead_source: "coda_website"`).
2. Create **Vehicle** for that customer (parse or store `vehicle_info`; use “TBD” make/model if not parseable).
3. Resolve `service_interest` to WashAI `service_ids[]` (e.g. map `"signature"` → id of “The Signature” service).
4. Either:
   - Create a **Booking** with status `scheduled` or `pending_confirmation` (if preferred_date/time provided and valid), or
   - Create only customer + vehicle and enqueue a “lead” for the team/agent to complete booking.
5. Trigger any confirmation (e.g. Twilio SMS, or leave to heartbeat).
6. Return a stable response, e.g. `{ "ok": true, "booking_id": 123 }` or `{ "ok": true, "customer_id": 456 }` so CODA can show “We’ll confirm shortly.”

**Security:** Keep this endpoint public but rate-limited; no API key required for the form. Optionally validate a simple shared secret header from CODA (e.g. server-side only) if CODA uses a BFF (see 1.3).

### 1.2 CORS

WashAI already uses `allow_origins=["*"]`. If you later restrict origins, add CODA’s production (and dev) origin, e.g. `https://codamiami.com`, `http://localhost:5173`.

### 1.3 CODA form → WashAI

**Option A — Direct from browser (simplest):**

- In CODA, add an env var, e.g. `VITE_WASHAI_API_URL=https://api.washai.com` (or your WashAI backend URL).
- On form submit: collect first name, last name (or split “name”), email, phone, address, service (dropdown matching WashAI services or keys like `essential` / `signature` / `pinnacle`), vehicle info (text), preferred date/time, notes.
- `fetch(POST, `${VITE_WASHAI_API_URL}/api/public/booking-request`, body)`.
- On success: show the same “Request received. We’ll confirm your booking shortly…” message you have now. On error: show a short message and optionally keep the form data.

**Option B — Via a small backend (BFF) or serverless:**

- CODA form POSTs to your own endpoint (e.g. `POST /api/booking-request` on the same domain or a serverless function).
- That endpoint calls WashAI `POST /api/public/booking-request` (or the multi-step create customer → vehicle → booking) with server-side API key if you add one. This keeps the WashAI URL and any secrets off the client.

---

## Path 2: Multi-step from CODA (not preferred)

**Goal:** No new WashAI endpoint; CODA would call existing WashAI CRUD in sequence. This puts more logic (ordering of calls, mapping, conflict check) on CODA; we prefer Path 1 so logic stays in WashAI.

### 2.1 CODA form fields

- **Required:** First name, last name, email, phone.  
- **Required for booking:** Service (map to WashAI `service_ids`), booking date, booking time, address.  
- **Optional:** Vehicle (year, make, model) or one “vehicle and location” text field.

### 2.2 Flow from CODA

1. **GET** WashAI `GET /api/services` (optional): to show service names and IDs in the form or to map “Essential” → id.
2. **POST** `POST /api/customers` with `first_name`, `last_name`, `email`, `phone`, `lead_source: "coda_website"`, and optional address.
3. **POST** `POST /api/vehicles` with `customer_id` from step 2, and `make`, `model`, `year` (or placeholder “TBD”).
4. **POST** `POST /api/bookings` with `customer_id`, `vehicle_id`, `service_ids[]`, `booking_date`, `booking_time`, `address`, `notes`. Compute `total_amount` from services or leave for WashAI to fill.
5. **Conflict check (optional):** Before step 4, call `GET /api/bookings/check-conflicts?date=...&time=...&duration_minutes=...` to avoid double-booking; if conflicts, show “This time isn’t available” and ask for another slot.

Implement this either in the CODA SPA (using `VITE_WASHAI_API_URL`) or in a small CODA backend/BFF that then calls WashAI.

---

## Optional: Agent chat on CODA

**Goal:** Let customers type things like “I want a full detail Saturday morning” and have the agent create the booking inside WashAI.

- Add a chat UI on CODA (e.g. “Questions? Chat with us” or “Book by message”).
- CODA front end calls WashAI **`POST /api/agent/chat`** with:
  - `message`: user text  
  - `session_id`: e.g. `coda_guest_<uuid>` stored in cookie or sessionStorage so the agent keeps context.
- No login required; treat as guest session. Agent can use existing tools to create customer, vehicle, booking, and to send confirmations (if Twilio etc. are configured).
- Keep the UI copy human (“Chat with us” / “Get a recommendation”) so it still feels like a normal premium site.

---

## Recommended order of work

1. **Implement WashAI side (single source of truth)**  
   - Add `POST /api/public/booking-request` in WashAI (and optionally a “lead” or “pending_booking” concept if you don’t want to create a full booking before confirming).  
   - Keep all logic in WashAI: conflict checks, confirmations, and any multi-step flow. CODA stays minimal.

2. **Wire CODA form (minimal logic)**  
   - Add `VITE_WASHAI_API_URL`. On submit: one POST to WashAI’s public endpoint. No multi-step, no conflict check, or booking logic on CODA.  
   - Keep current success/error UX; no mention of WashAI or “AI” in the UI.

3. **Confirmations**  
   - Rely on WashAI heartbeat and gateway (e.g. Twilio) to send “Booking confirmed” / “We’ll be there at…” — no custom messaging logic on CODA.

4. **Optional later**  
   - Add agent chat widget on CODA using `/api/agent/chat` and guest sessions.  
   - Add availability or conflict check in the form (date/time picker + `check-conflicts`) for a more “instant” feel.

---

## Summary

| Step | Action |
|------|--------|
| 1 | Add `POST /api/public/booking-request` in WashAI; keep all booking, update, and messaging logic there. |
| 2 | CODA form: collect fields, single POST to WashAI; no booking/conflict logic on CODA. |
| 3 | Keep success message as-is (“We’ll confirm shortly”); no AI/tech wording. |
| 4 | Use WashAI heartbeat + gateway for confirmations; no custom messaging on CODA. |
| 5 | (Optional) Add chat widget on CODA calling `POST /api/agent/chat` with guest session. |

**Principle:** CODA = thin UI and one form POST. WashAI = all logic for bookings, updates, and messaging.
