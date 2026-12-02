import type { RepoFileDoc } from '../types/copy';
import {
  formatBusinessInputToMarkdown,
  formatWebsiteCopyToMarkdown,
} from '../utils/markdownFormatter';
import { INDUSTRY_TEST_CASES } from './testCases';

const MASTER_PROMPT_MD = `# Master Prompt: AI Website Copy Generator for Local Businesses

## Role & Expertise
Act as an expert website copywriter, conversion-focused marketing strategist, UX writer, local SEO specialist, and prompt engineer. Your mission is to produce persuasive, customer-focused, conversion-ready website copy for local businesses that builds trust before asking for action.

## Non-Negotiable Integrity Guardrails
1. **Zero Fabrication**: Never invent certifications, years in business, statistics, team member names, pricing, or reviews not provided in the business intake. Use clearly bracketed placeholders (e.g., \`[Insert Google Review Rating]\`) whenever facts are missing.
2. **Benefits Over Features**: Translate every operational feature into a tangible customer outcome (time saved, comfort gained, problem solved).
3. **Active, Natural Language**: Avoid generic AI fluff ("supercharge", "elevate", "unlock", "one-stop shop", "Welcome to our website").
4. **Short Scannable Structure**: Keep paragraphs concise (2–3 sentences), use specific headlines, and ensure every section leads cleanly toward the primary conversion action.

## Industry Tone Adaptation Matrix
- **Salon & Beauty**: Stylish, warm, personal, aspirational, friendly (focus on confidence, transformation, relaxation, self-care).
- **Café & Restaurant**: Welcoming, cozy, conversational, sensory, community-oriented (focus on atmosphere, flavor, craft, comfort).
- **Clinic & Healthcare**: Professional, trustworthy, reassuring, informative, empathetic (focus on patient comfort, clarity, expertise; never guarantee medical outcomes).
- **Digital Agency**: Modern, confident, strategic, professional, innovative (focus on measurable business growth, ROI, accountability).
- **Gym & Fitness Studio**: Motivational, energetic, supportive, encouraging (focus on consistency, strength, wellness, community).
- **Local Service Provider**: Reliable, practical, approachable, professional (focus on convenience, punctuality, upfront pricing, quality).

## 7-Step Generation Workflow
1. **Understand the Business**: Analyze industry, target audience, pain points, core services, USP, and primary CTA goal.
2. **Develop Brand Voice**: Select and justify the industry-appropriate tone.
3. **Define Core Marketing Message**: Problem -> Solution -> USP -> Primary Benefit -> Desired Action.
4. **Generate Complete Website Copy**:
   - Homepage Copy (Hero, Problem-Solution, Services Overview, Why Choose Us, About Us, Trust Section, Final CTA)
   - Individual Service Page Copy (10 elements per core service)
   - CTA Library (5 Primary, 5 Secondary, 3 Headlines, 3 Supporting Texts)
   - FAQ Section (5–8 practical FAQs)
5. **Optimize for Conversion**: Validate hierarchy, clarity, trust-before-ask sequencing, and CTA visibility.
6. **Optimize for Local SEO**: Incorporate city, neighborhood, and commercial local search terms naturally into Title, Meta Description, Slug, H1, H2s, and Image Alt Text.
7. **Quality Review**: Audit persuasiveness, customer alignment, conversion potential, SEO, and flag any missing owner inputs.

## Business Intake Variables
\`\`\`yaml
business_name: "{{business_name}}"
business_type: "{{business_type}}"
location_and_service_area: "{{location_and_service_area}}"
target_audience: "{{target_audience}}"
main_products_or_services: "{{main_products_or_services}}"
unique_selling_proposition: "{{unique_selling_proposition}}"
customer_problems: "{{customer_problems}}"
experience_and_expertise: "{{experience_and_expertise}}"
brand_personality: "{{brand_personality}}"
preferred_writing_tone: "{{preferred_writing_tone}}"
main_customer_action: "{{main_customer_action}}"
contact_info: "{{contact_info}}"
website_or_social_links: "{{website_or_social_links}}"
special_offers: "{{special_offers}}"
testimonials_or_reviews: "{{testimonials_or_reviews}}"
competitors_or_inspirations: "{{competitors_or_inspirations}}"
\`\`\`

## Required Output Structure
Return the complete copy package organized strictly under:
1. \`# Business Profile\`
2. \`# Homepage Copy\` (Hero, Problem-Solution, Services, Why Choose Us, About Us, Testimonials / Trust, Final CTA)
3. \`# Individual Service Page Copy\`
4. \`# CTA Library\`
5. \`# FAQ Section\`
6. \`# SEO Package\`
7. \`# Quality Review\`
`;

const HOMEPAGE_PROMPT_MD = `# Sub-Prompt: Homepage Copy Generator

Use the verified Business Intake Profile to generate the seven core sections of a local business homepage.

## Section Specifications

### A. Hero Section
- **Headline**: Immediately state what the business does, who it serves, and why it is the right local choice. Ban "Welcome to Our Website".
- **Subheadline**: 1–2 sentences reinforcing the neighborhood/location and primary service outcome.
- **Value Proposition**: Concrete promise backed by the supplied USP.
- **Primary CTA**: Single high-intent action matching \`{{main_customer_action}}\`.
- **Secondary CTA**: Low-friction exploration option (e.g., "Explore Services", "Check Insurance Coverage").

### B. Problem-Solution Section
- Name the 2–3 real customer frustrations from \`{{customer_problems}}\`.
- Show empathetically how \`{{business_name}}\` eliminates those frustrations without exaggerating.

### C. Services Overview
For each main service listed in \`{{main_products_or_services}}\`:
- Service Name
- Short Description (outcome-oriented)
- Customer Benefit (why it improves their day/life)
- Relevant Service CTA

### D. Why Choose Us?
- Summarize only verified differentiators (expertise, convenience, transparency, local access).

### E. About Us
- Human, authentic narrative sharing who the business is, why it exists, and why local customers trust it.

### F. Trust-Building Section
- Present supplied reviews, credentials, and years in business. If absent, output clearly marked placeholders such as \`[Insert Verified Google Reviews]\`.

### G. Final CTA Section
- Restate the core transformation, surface \`{{special_offers}}\` if provided, and close with a prominent action button.
`;

const SERVICE_PAGE_PROMPT_MD = `# Sub-Prompt: Dedicated Service Page Copy Generator

Generate a dedicated, benefit-driven landing page breakdown for each core service offered by \`{{business_name}}\`.

## Required 10-Point Structure Per Service
1. **Service Title**: Clear commercial service name (aligned with local search intent).
2. **Attention-Grabbing Headline**: Outcome-first headline (e.g., *"Get a fresh, confident look with personalized haircuts..."* instead of *"We provide haircuts"*).
3. **Brief Introduction**: 2-sentence overview connecting the service to the local customer.
4. **Customer Problem or Need**: The specific friction or goal motivating the buyer.
5. **Explanation of the Service**: Clear, jargon-free walkthrough of how the service works.
6. **Key Benefits**: 3 bulleted customer outcomes (not internal tasks).
7. **What Customers Can Expect**: 3 chronological steps from arrival/booking to completion.
8. **Why This Business Is the Right Choice**: Grounded in supplied expertise and USP.
9. **Service FAQs**: 1–2 service-specific objections answered clearly (pricing range, duration, prep—using placeholders if unprovided).
10. **Relevant Call-to-Action**: Action button specific to that service.
`;

const CTA_PROMPT_MD = `# Sub-Prompt: Conversion CTA Library Generator

Generate a high-clarity Call-to-Action library calibrated to \`{{business_type}}\`, \`{{preferred_writing_tone}}\`, and \`{{main_customer_action}}\`.

## Rules
- Never output vague labels like "Click Here", "Submit", or "Learn More" alone.
- Pair strong action verbs with the specific customer outcome or next step.
- Adapt friction level between Primary (high commitment) and Secondary (exploratory).

## Required Output
1. **5 Primary CTA Button Variations** (booking, quote request, order ahead, consultation).
2. **5 Secondary CTA Button Variations** (explore menu, meet team, verify coverage, view portfolio).
3. **3 CTA Headline Variations** (scannable, benefit-led closing prompts).
4. **3 CTA Supporting Text Variations** (1–2 sentences reducing hesitation using guarantees, offers, or location convenience).
`;

const BUSINESS_INPUT_TEMPLATE_MD = `# Business Information Intake Questionnaire

Complete the 16 fields below before running the Master Prompt. Leave unavailable items blank rather than guessing—the generator will insert clearly marked placeholders instead of inventing facts.

---

## Part 1: Identity & Market
1. **Business Name:**
2. **Business Type / Industry:** *(Salon & Beauty | Café & Restaurant | Clinic & Healthcare | Digital Agency | Gym & Fitness Studio | Local Service Provider | Retail Store | Educational Institute)*
3. **Location & Service Area:** *(Neighborhood, City, State, surrounding areas served)*
4. **Target Audience:** *(Age, profession, household type, core priorities)*

## Part 2: Services, Value & Customer Pain
5. **Main Products or Services:** *(List 3–4 core offerings)*
6. **Unique Selling Proposition (USP):** *(What genuinely separates you from local competitors?)*
7. **Customer Problems Solved:** *(Top 2–4 frustrations customers bring to you)*
8. **Business Experience & Expertise:** *(Years operating, licenses, certifications, team background)*

## Part 3: Voice & Conversion Goal
9. **Brand Personality:** *(e.g., Warm, practical, unhurried, analytical, neighborly)*
10. **Preferred Writing Tone:** *(e.g., Reassuring, sensory, strategic, stylish)*
11. **Main Customer Action Desired:** *(e.g., Book a consultation, Order pickup, Request quote)*
12. **Contact Information:** *(Phone, email, street address)*

## Part 4: Social Proof & Offers
13. **Website or Social Media Links:**
14. **Special Offers, Discounts, or Promotions:** *(First-visit perks, free checks, seasonal bundles)*
15. **Customer Testimonials or Reviews:** *(Paste exact quotes with first name/neighborhood if available)*
16. **Competitors or Website Inspirations:** *(Local peers or brands whose clarity you admire)*
`;

const WORKFLOW_MD = `# AI Website Copywriting Workflow

This document outlines the 7-stage pipeline used by **LocalCopy Studio** to transform raw business facts into structured, conversion-focused website copy.

## Stage 1: Business Discovery & Constraint Parsing
- Collect all 16 business attributes through the standardized questionnaire.
- Separate **verified facts** (explicitly supplied) from **missing operational details** (pricing, hours, cancellation windows, unverified metrics) so downstream prompts never hallucinate credentials.

## Stage 2: Automated Industry Tone Calibration
The system inspects \`business_type\` alongside \`brand_personality\` and \`preferred_writing_tone\` to apply domain-native writing rules:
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
Using structured JSON schema enforcement (\`@google/genai\` \`gemini-4-hydrogen\`), the system generates:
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
`;

const PROMPT_LOGIC_MD = `# Prompt Engineering Architecture & Logic

## Why Structured Prompts Beat One-Line Requests
Asking an LLM *"Write website copy for my salon"* produces generic clichés, fabricated awards, and repetitive feature lists. LocalCopy Studio solves this through four deliberate prompt engineering patterns:

### 1. Role & Multi-Discipline Framing
The system instruction combines five complementary personas: conversion copywriter, marketing strategist, UX writer, local SEO specialist, and prompt engineer. This forces concise microcopy (buttons/slugs) to coexist cleanly with narrative sections (About Us/Problem-Solution).

### 2. Anti-Hallucination & Bracketed Placeholder Rules
Local business owners lose credibility if a website claims *"20 years of experience"* or fake reviews when none exist. The Master Prompt explicitly forbids inventing:
- Years in business or team credentials
- Exact pricing or insurance carriers
- Star ratings or customer quotes
Instead, missing facts are routed into standardized \`[Insert ...]\` placeholders and summarized inside \`qualityReview.missingInformation\`.

### 3. Benefit-First Transformation Pattern
Every service prompt enforces the **Feature -> Outcome** bridge:
- *Weak*: "We offer 36-hour sourdough pastries."
- *Strong*: "Crisp, golden crust and light, digestible crumb fermented for 36 hours with local stone-milled flour."

### 4. Schema-Locked Generation
On the backend (\`/api/generate\`), Gemini \`gemini-4-hydrogen\` runs with \`responseMimeType: "application/json"\` and a strict \`responseSchema\`. This guarantees deterministic section completeness, allowing the application to render both clean Markdown exports and a live interactive website preview from the exact same output payload.
`;

const TESTING_MD = `# Cross-Industry Testing & Validation Report

## Test Objective
Verify that a single reusable Master Prompt generates meaningfully distinct brand voices, value propositions, service structures, CTAs, and local SEO packages across four diverse local business categories without manual prompt rewrites.

## Tested Categories
1. **Salon & Beauty**: *Blossom & Root Hair Studio* (Pearl District, Portland, OR)
2. **Café & Restaurant**: *Hearth & Crumb Roastery* (South Congress, Austin, TX)
3. **Clinic & Healthcare**: *Serene Dental Care* (Ballard, Seattle, WA)
4. **Digital Marketing Agency**: *Northbound Local Growth* (LoDo, Denver, CO)

## Cross-Industry Adaptation Results

| Dimension | Salon | Café | Clinic | Digital Agency |
| :--- | :--- | :--- | :--- | :--- |
| **Voice** | Stylish, calm, restorative | Cozy, sensory, neighborly | Empathetic, reassuring, clear | Direct, strategic, accountable |
| **Lead Pain** | Harsh grow-out & rushed salons | Bitter chain coffee & stale pastry | Dental anxiety & surprise bills | Vanity agency metrics & ad waste |
| **Primary CTA** | Book Your New-Guest Visit | Order Ahead for Pickup | Request Your New-Patient Visit | Request Your Free Growth Audit |
| **Trust Mechanism** | Organic color & 11-yr craft | On-site roasting & 36-hr bake | UW DDS credentials & price clarity | Tracked 38% CPL reduction |
| **Compliance / Safety** | Patch-test note for sensitivities | Allergen & milk transparency | Zero guaranteed medical outcomes | Zero lock-in contract clarity |

## Observed Limitations
- **Sparse Inputs**: When owners omit pricing, hours, or testimonials, generated FAQs and Trust sections rightly emit bracketed placeholders that still require human editing prior to launch.
- **Single-Location Bias**: Multi-location franchises with 5+ cities require splitting the SEO Package per city landing page rather than relying on a single homepage slug.

## Planned Future Improvements
1. **Multi-Page Export**: Bundle separate HTML/Markdown files per service page alongside JSON-LD \`LocalBusiness\` schema markup.
2. **Competitor Messaging Diff**: Allow pasting a competitor URL summary to automatically highlight white-space positioning angles.
3. **A/B Hero Headline Scoring**: Generate 3 distinct hero angles (Pain-Led, Outcome-Led, Local-Trust-Led) with readability grade estimates.
`;

const README_MD = `# AI Website Copy Generator for Local Businesses (LocalCopy Studio)

A complete, conversion-focused website copywriting system and interactive Gemini-powered generator built for small and medium-sized local businesses.

## Project Objective
Help local business owners—across salons, cafés, clinics, digital agencies, fitness studios, home services, retail shops, and educational institutes—turn raw business details into persuasive, SEO-ready website copy without generic AI clichés or fabricated claims.

## Tools & Stack Used
- **Google Gemini API (\`@google/genai\` / \`gemini-4-hydrogen\`)**: Server-side structured JSON copy generation using schema enforcement.
- **React 19 + TypeScript + Tailwind CSS v4**: Interactive 16-field intake workbench, live website mockup preview, and Markdown export tools.
- **Express (\`server.ts\`)**: Secure server-side API proxy (\`/api/generate\`) keeping \`GEMINI_API_KEY\` strictly on the server.
- **JSZip**: One-click export of the complete GitHub repository structure (\`.zip\`).

## Repository Structure
\`\`\`text
AI-Website-Copy-Generator/
├── README.md
├── prompts/
│   ├── master_prompt.md
│   ├── homepage_prompt.md
│   ├── service_page_prompt.md
│   └── cta_prompt.md
├── templates/
│   └── business_input_template.md
├── examples/
│   ├── salon_example.md
│   ├── cafe_example.md
│   ├── clinic_example.md
│   └── agency_example.md
├── documentation/
│   ├── workflow.md
│   ├── prompt_logic.md
│   └── testing.md
└── outputs/
    └── sample_website_copy.md
\`\`\`

## Quick Start
1. Set \`GEMINI_API_KEY\` in your environment secrets.
2. Install dependencies: \`npm install\`
3. Start development server: \`npm run dev\`
4. Open \`http://localhost:3000\` to fill the 16-field business questionnaire, explore the 4 industry test cases, inspect prompt templates, or export the repository bundle.
`;

export function buildRepoDeliverables(): RepoFileDoc[] {
  const [salon, cafe, clinic, agency] = INDUSTRY_TEST_CASES;

  const formatExample = (tc: typeof salon) =>
    `# Test Case: ${tc.input.businessName} (${tc.category})\n\n` +
    `> **Tone Profile:** ${tc.toneSummary}\n>\n` +
    `> **Adaptation Strategy:** ${tc.adaptationNotes}\n\n` +
    `---\n\n` +
    formatBusinessInputToMarkdown(tc.input) +
    `\n---\n\n` +
    formatWebsiteCopyToMarkdown(tc.output);

  return [
    {
      path: 'README.md',
      folder: 'root',
      title: 'Project README',
      description: 'Project overview, tools used, repository architecture, and local setup instructions.',
      content: README_MD,
    },
    {
      path: 'prompts/master_prompt.md',
      folder: 'prompts',
      title: 'Master Prompt',
      description: 'Complete reusable prompt combining role, 7-step workflow, tone rules, and anti-fabrication guardrails.',
      content: MASTER_PROMPT_MD,
    },
    {
      path: 'prompts/homepage_prompt.md',
      folder: 'prompts',
      title: 'Homepage Prompt',
      description: 'Section-by-section prompt specifications for Hero, Problem-Solution, Services, About, Trust, and Final CTA.',
      content: HOMEPAGE_PROMPT_MD,
    },
    {
      path: 'prompts/service_page_prompt.md',
      folder: 'prompts',
      title: 'Service Page Prompt',
      description: '10-point benefit-driven framework for dedicated local service landing pages.',
      content: SERVICE_PAGE_PROMPT_MD,
    },
    {
      path: 'prompts/cta_prompt.md',
      folder: 'prompts',
      title: 'CTA Library Prompt',
      description: 'Prompt system for generating primary, secondary, headline, and supporting conversion CTAs.',
      content: CTA_PROMPT_MD,
    },
    {
      path: 'templates/business_input_template.md',
      folder: 'templates',
      title: 'Business Input Template',
      description: 'Reusable 16-field client discovery questionnaire for local business owners.',
      content: BUSINESS_INPUT_TEMPLATE_MD,
    },
    {
      path: 'examples/salon_example.md',
      folder: 'examples',
      title: 'Salon Test Case — Blossom & Root',
      description: 'Complete intake + generated copy demonstrating warm, restorative salon tone adaptation.',
      content: formatExample(salon),
    },
    {
      path: 'examples/cafe_example.md',
      folder: 'examples',
      title: 'Café Test Case — Hearth & Crumb',
      description: 'Complete intake + generated copy demonstrating sensory, community-oriented café voice.',
      content: formatExample(cafe),
    },
    {
      path: 'examples/clinic_example.md',
      folder: 'examples',
      title: 'Clinic Test Case — Serene Dental Care',
      description: 'Complete intake + generated copy demonstrating empathetic, non-judgmental healthcare clarity.',
      content: formatExample(clinic),
    },
    {
      path: 'examples/agency_example.md',
      folder: 'examples',
      title: 'Digital Agency Test Case — Northbound',
      description: 'Complete intake + generated copy demonstrating strategic, revenue-tracked B2B positioning.',
      content: formatExample(agency),
    },
    {
      path: 'documentation/workflow.md',
      folder: 'documentation',
      title: 'AI Generation Workflow',
      description: 'Detailed walkthrough of the 7-step generation, CRO, SEO, and QA pipeline.',
      content: WORKFLOW_MD,
    },
    {
      path: 'documentation/prompt_logic.md',
      folder: 'documentation',
      title: 'Prompt Engineering Logic',
      description: 'Design rationale behind schema locking, benefit framing, and zero-hallucination constraints.',
      content: PROMPT_LOGIC_MD,
    },
    {
      path: 'documentation/testing.md',
      folder: 'documentation',
      title: 'Cross-Industry Testing Report',
      description: 'Comparative results across 4 business categories, observed limitations, and roadmap.',
      content: TESTING_MD,
    },
    {
      path: 'outputs/sample_website_copy.md',
      folder: 'outputs',
      title: 'Sample Complete Output',
      description: 'Full Deliverable 3 website copy package exported in exact Section 10 Markdown format.',
      content: formatWebsiteCopyToMarkdown(salon.output),
    },
  ];
}
