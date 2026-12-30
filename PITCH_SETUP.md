# Vendor2U - Unified Pitch Demo Setup Guide

This folder (`Vendor2U-pitch-demo/`) is your **single unified presentation & judges QR build** derived from `Vendor2U-main` (keeping `Vendor2U-main` 100% untouched as the original SRS v1.2 submission).

> **Why one deployment is enough:** Pitch DevTools is hidden behind `Ctrl + Shift + D` or **5 quick taps** on the Dango icon, and its controls are lightweight stage shortcuts - so one clean URL serves **both** your live stage projector and the judges' QR code.

## What's Added vs. `Vendor2U-main`
- **Perpetual Pitch-Safe Demo Mode (`PITCH_DEMO_MODE=true`):** Seeded demo stalls never expire during pitch week, Hamizan's Peak-Boost stays active, and Dewan Canselor's Takoyaki booth (`lst-3`) stays intentionally stale (`52m ago`) so the 45-minute freshness warning always renders. *(Newly created judge test stalls still expire normally so judges can see real auto-expiry behavior.)*
- **Local Food & Craft Photos (`frontend/public/stalls/`):** Zero external Unsplash requests - instant loading even on slow lecture-hall Wi-Fi.
- **Official Dango Mascot Icon (`frontend/public/dango-mascot.png`):** Used cleanly in the navbar, AuthModal, logged-out Seller Studio hero, Pitch DevTools header, and browser favicon.
- **Independent Scrollable Discover Feed (Desktop):** The UMS map stays locked in place while the right-hand listing feed scrolls independently; mobile keeps natural vertical page scrolling.
- **Task 3 Waitlist Nod:** Added `lst-10` - *Ayam Gunting & Jagung Cheese Tarik* at KKAB Walkway.
- **v1.3 Preview Polish:**
  - Logged-out Seller Studio shows a prominent **"1-Click Try Seller Demo (Hamizan)"** button.
  - Prominent **1-Tap Quick Status** bar (`Available` / `Low Stock` / `Sold Out`) on live Seller Studio cards with instant Discover sync.
  - Collapsible static **DuitNow QR** card inside stall modals tagged with a **`v1.3 Preview`** badge.
  - Horizontally scrollable / non-truncating mode filter pills on 360px–390px mobile screens.
- **Hidden Pitch DevTools Drawer:** Invisible to judges; toggle with **`Ctrl + Shift + D`** or **5 quick taps** on the Dango navbar icon. Includes:
  - `Reset Demo State` + `Perpetual Freshness ON` badge
  - Instant Role Switcher (`Guest`, `Hero Seller`, `Moderator`)
  - 4 Q&A Quick-Jumpers (`Anjung +3`, `45m Stale`, `Peak-Boost`, `Go Live Form`)
  - `Mobile Preview (390px)` toggle using a real `390 × 844` iframe bezel

## Deploying `Vendor2U-pitch-demo` to Vercel (Single Unified URL)
Set these Environment Variables on your Vercel project:
- `PITCH_DEMO_MODE=true` *(default in code)*
- `VITE_ENABLE_PITCH_DEVTOOLS=true` *(default in code - set `false` anytime if you ever want to disable the hidden shortcut)*
- `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` *(or `KV_REST_API_URL` / `KV_REST_API_TOKEN`)*
- `V2U_STORE_KEY=vendor2u:pitch-demo` *(keeps pitch state isolated from `main` while projector + judges' phones share live sync!)*

> **Stage Tip:** Click `Reset Demo State` inside Pitch DevTools right before entering the room, keep **Discover** open in one browser tab, and switch between `Discover ↔ Seller Studio` **inside the same tab** for 0ms visual sync.
