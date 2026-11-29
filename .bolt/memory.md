# Project memory

## Product intent & audience

- ELIXIR KEFI is a premium food brand with product lines: Ice Cream, Chocolates, Dry Fruits & Nuts, and Drinks.
- Customer-facing catalogue website with WhatsApp ordering (no live cart/checkout).
- Audience: end-customers placing order enquiries via WhatsApp; an owner dashboard exists for catalogue maintenance.

## Brand personality & voice

- Vibrant, fruity, elegant; inviting and product-focused.
- Ordering is enquiry-based rather than transactional.

## Visual design & UX direction

- Layout, typography, logo, and animations are preserved from the original design — colour theme was swapped, not a full redesign.
- Current palette (vibrant fruity, token-driven via a shared theme config file):
  - Deep raspberry replaces dark chocolate for hero, footer, dark sections.
  - Mango amber is the accent for buttons, highlights, and the "Craving Something Sweet?" banner.
  - Soft vanilla cream backgrounds keep pages light and appetising.
  - Category tile accents: strawberry pink (Ice Cream), mango (Chocolates), pistachio green (Dry Fruits & Nuts), mint (Drinks).
  - WhatsApp buttons retain familiar green for customer recognition.
  - Favicon updated to raspberry-and-mango look.
- Mobile-first: category filter bar scrolls horizontally with hidden scrollbar; product cards stack single-column on small screens; tap targets sized for touch.
- Ice cream product cards include selectable flavour chips (multi-select) and a quantity stepper; other categories use clean card layout.
- WhatsApp order flow prompts for customer name (persisted for reuse) before opening WhatsApp.
- Project follows global stack conventions defined in `.bolt/prompt` (JSX + Tailwind + Lucide React, `@/` alias).

## Decisions, constraints & rationale

- Colour tokens are centralised in one config file so the entire site recolours by swapping palette values.
- WhatsApp business number: 9746458701.
- WhatsApp message format includes: product names, selected flavours, quantities, price or "Price on Request", customer name, and an order enquiry line.
- Prices are never invented; products missing a price display "Price on Request" across the site and dashboard.
- Default ice cream flavour set: Vanilla, Chocolate, Strawberry, Butterscotch, Mango, Pista, Black Currant, Tender Coconut.
- Owner dashboard supports per-product flavour editing via comma-separated list; empty value falls back to default ice cream flavours.
- Contact page form also composes a formatted WhatsApp enquiry.
- Catalogue is structured for easy updates (data-driven products + dashboard).

## Open questions & assumptions

- Real-device WhatsApp handoff (deep link opening WhatsApp app with prefilled message) is unverified; needs live phone test.
- Product prices and exact flavour availability are owner-supplied; current defaults are placeholders until confirmed.
- No payment/shipping flow implied — ordering is enquiry-only via WhatsApp.
- User may want further tuning of specific fruity shades once seen live.