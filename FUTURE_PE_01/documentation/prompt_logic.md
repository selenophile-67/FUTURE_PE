# Prompt Engineering Architecture & Logic

## Why Structured Prompts Beat One-Line Requests
Asking an LLM *"Write website copy for my salon"* produces generic clichés, fabricated awards, and repetitive feature lists. LocalCopy Studio solves this through four deliberate prompt engineering patterns:

### 1. Role & Multi-Discipline Framing
The system instruction combines five complementary personas: conversion copywriter, marketing strategist, UX writer, local SEO specialist, and prompt engineer. This forces concise microcopy (buttons/slugs) to coexist cleanly with narrative sections (About Us/Problem-Solution).

### 2. Anti-Hallucination & Bracketed Placeholder Rules
Local business owners lose credibility if a website claims *"20 years of experience"* or fake reviews when none exist. The Master Prompt explicitly forbids inventing:
- Years in business or team credentials
- Exact pricing or insurance carriers
- Star ratings or customer quotes
Instead, missing facts are routed into standardized `[Insert ...]` placeholders and summarized inside `qualityReview.missingInformation`.

### 3. Benefit-First Transformation Pattern
Every service prompt enforces the **Feature -> Outcome** bridge:
- *Weak*: "We offer 36-hour sourdough pastries."
- *Strong*: "Crisp, golden crust and light, digestible crumb fermented for 36 hours with local stone-milled flour."

### 4. Schema-Locked Generation
On the backend (`/api/generate`), Gemini `gemini-4-hydrogen` runs with `responseMimeType: "application/json"` and a strict `responseSchema`. This guarantees deterministic section completeness, allowing the application to render both clean Markdown exports and a live interactive website preview from the exact same output payload.
