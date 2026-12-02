# AI Website Copywriting Workflow

This document outlines the 7-stage pipeline used by **LocalCopy Studio** to transform raw business facts into structured, conversion-focused website copy.

## Stage 1: Business Discovery & Constraint Parsing
- Collect all 16 business attributes through the standardized questionnaire.
- Separate **verified facts** (explicitly supplied) from **missing operational details** (pricing, hours, cancellation windows, unverified metrics) so downstream prompts never hallucinate credentials.

## Stage 2: Automated Industry Tone Calibration
The system inspects `business_type` alongside `brand_personality` and `preferred_writing_tone` to apply domain-native writing rules:
- **Salons**: Sensory, confidence-focused, calm luxury.
- **Cafés**: Warm, aromatic, neighborhood rhythm.
- **Clinics**: Empathetic, anxiety-aware, strictly non-guaranteed clinical wording.
- **Digital Agencies**: Direct, revenue-attributed, zero-fluff B2B clarity.

## Stage 3: Core Messaging Architecture
Before drafting headlines, the workflow locks five anchors:
1. Primary Customer Pain Point
2. Business Mechanism / Solution
3. Verified USP
4. Primary Tangible Benefit
5. Single Dominant Conversion Goal

## Stage 4: Multi-Asset Copy Synthesis
Using structured JSON schema enforcement (`@google/genai` `gemini-4-hydrogen`), the system generates:
- 7 Homepage Sections
- Individual 10-part Service Pages (up to 4 core offerings)
- 16-item CTA Library (5 Primary, 5 Secondary, 3 Headlines, 3 Supporting Texts)
- 5–8 Objection-Handling FAQs

## Stage 5: Conversion Rate Optimization (CRO) Pass
- Eliminates generic greetings (*"Welcome to our website"*).
- Sequences trust proof directly adjacent to service claims.
- Enforces active verbs in every CTA button.

## Stage 6: Local SEO Packaging
- Integrates city, neighborhood, and commercial intent phrases into natural human-readable headings, 50–60 character SEO title, 140–160 character meta description, clean URL slug, H2 hierarchy, and descriptive image alt text.

## Stage 7: Quality Assurance & Gap Reporting
Every run finishes with an explicit **Quality Review** summarizing persuasiveness, conversion strength, SEO hygiene, and a checklist of bracketed placeholders requiring owner verification before going live.
