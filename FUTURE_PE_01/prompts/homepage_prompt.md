# Sub-Prompt: Homepage Copy Generator

Use the verified Business Intake Profile to generate the seven core sections of a local business homepage.

## Section Specifications

### A. Hero Section
- **Headline**: Immediately state what the business does, who it serves, and why it is the right local choice. Ban "Welcome to Our Website".
- **Subheadline**: 1–2 sentences reinforcing the neighborhood/location and primary service outcome.
- **Value Proposition**: Concrete promise backed by the supplied USP.
- **Primary CTA**: Single high-intent action matching `{{main_customer_action}}`.
- **Secondary CTA**: Low-friction exploration option (e.g., "Explore Services", "Check Insurance Coverage").

### B. Problem-Solution Section
- Name the 2–3 real customer frustrations from `{{customer_problems}}`.
- Show empathetically how `{{business_name}}` eliminates those frustrations without exaggerating.

### C. Services Overview
For each main service listed in `{{main_products_or_services}}`:
- Service Name
- Short Description (outcome-oriented)
- Customer Benefit (why it improves their day/life)
- Relevant Service CTA

### D. Why Choose Us?
- Summarize only verified differentiators (expertise, convenience, transparency, local access).

### E. About Us
- Human, authentic narrative sharing who the business is, why it exists, and why local customers trust it.

### F. Trust-Building Section
- Present supplied reviews, credentials, and years in business. If absent, output clearly marked placeholders such as `[Insert Verified Google Reviews]`.

### G. Final CTA Section
- Restate the core transformation, surface `{{special_offers}}` if provided, and close with a prominent action button.
