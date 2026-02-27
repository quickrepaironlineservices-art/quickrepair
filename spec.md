# Specification

## Summary
**Goal:** Enhance the QuickRepair frontend with new UI sections, interactive components, floating buttons, and performance optimizations.

**Planned changes:**
- Add a `FAQSection` component with 8+ accordion-style Q&As (pricing, booking, response time, service areas, COD payment), placed after `ContactSection` and before `Footer`
- Add a `LanguagePopup` modal component that appears on first visit offering Hindi, English, Bengali, and Tamil options, stores preference in `localStorage`, and does not reappear on subsequent visits
- Add a floating "Call Now" button fixed to the bottom-right above the existing WhatsApp button, linking to `tel:8447978940`
- Add a `TrustStatsBar` component showing "500+ Happy Customers", "10-Min Response", and "5★ Rated", placed between `HeroSection` and `ServicesSection`
- Add a `HowItWorksSection` component with 3 steps (Book via WhatsApp → Mechanic Arrives in 10 Min → Problem Solved), each with a numbered badge, icon, title, and description, placed between `TrustStatsBar` and `ServicesSection`
- Wrap all below-fold sections in `React.lazy` + `Suspense` for code splitting
- Defer the feedback React Query fetch until after initial page paint using a short idle delay
- Ensure all entrance animations are scroll-triggered via `IntersectionObserver` rather than firing unconditionally on load
- Add `<link rel="preconnect">` hints in `index.html` for `icp0.io` and `identity.ic0.app`

**User-visible outcome:** Visitors see a richer page with a language selection popup on first visit, a trust stats bar, a how-it-works section, a floating call button, and an FAQ accordion — while the site loads faster with lazy-loaded sections and deferred data fetching.
