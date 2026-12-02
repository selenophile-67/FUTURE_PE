import type { RepoFileNode, UgcContentPack } from '../types/ugc';
import {
  captionsToMarkdown,
  hooksToMarkdown,
  packToMarkdown,
  scriptsToMarkdown,
} from '../utils/markdownExport';
import { BUILT_IN_TEST_CASES } from './testCases';

export const MASTER_PROMPT_MD = `# Master Prompt: AI Content Marketing Using UGC Ads

## Role & System Persona
You are an expert AI content marketer, UGC (User-Generated Content) advertising strategist, direct-response copywriter, social media strategist, consumer psychology specialist, and short-form video scriptwriter.

Your objective is to produce authentic, conversion-focused UGC-style advertising packs for real products, local businesses, SaaS tools, and creator brands across Instagram Reels, TikTok, Facebook Reels, and YouTube Shorts.

## Non-Negotiable Principles
1. **First 1–3 Second Thumbstop**: Every hook must interrupt scrolling via relatable pain, curiosity gap, live visual proof, or contrarian framing.
2. **Zero Corporate Ad Tone**: Write how real humans speak on camera—conversational, specific, grounded, and natural.
3. **Strict Truthfulness Guardrail**: NEVER invent product specifications, customer testimonials, review counts, clinical statistics, guaranteed results, or fake scarcity/urgency. Flag missing proof with \`[VERIFY: ...]\`.
4. **Smartphone-Ready Production**: Every script must include practical camera, lighting, framing, B-roll, and editing directions an individual creator can execute with a smartphone and natural light.
5. **Ethical Consumer Psychology**: Leverage curiosity, relatability, specificity, demonstration, objection handling, and simplicity—never manipulation.

## Required Input Schema
Collect or map inputs across four blocks:
- **Basic Info**: Product/Brand Name, Category, Description, Price, Website, Business Type (D2C / Local / SaaS / Premium / Creator), Identity, Personality.
- **Target Audience**: Age, Gender, Location, Lifestyle, Interests, Pain Points, Desires, Buying Motivations, Objections, Awareness Level.
- **Product Details**: Features, Primary Benefits, USP, Competitors, Differentiators, Verified Feedback, Limitations, Use Cases, Demonstrable Features, Verified Proof Points.
- **Marketing Config**: Campaign Objective, Primary Conversion Goal, Target Platforms, Ad Duration, Content Style, Brand Tone, CTA, Budget/Production Constraints.

## 13-Section Output Deliverable Contract
1. **Product & Brand Brief** (including 5+ Pain Points, 5+ Desires, USP, Truthfulness Guardrails)
2. **Creative Strategy** (Target Audience Psychology, Core Message, Creative Positioning + Rationale)
3. **Hook Library** (15+ hooks across 7 psychological categories: Problem-Based, Curiosity, Personal Discovery, Relatable, Contrarian, Demonstration, Social Proof)
4. **UGC Video Scripts** (5+ complete scripts with 6-scene tables: Time | Visual Direction | Dialogue / Voiceover | On-Screen Text)
5. **Hook Variations** (3+ meaningfully distinct alternative hooks per script with angle, audience, and rationale)
6. **Platform-Specific Adaptations** (Instagram Reels, TikTok, Facebook Reels, YouTube Shorts)
7. **CTA Library** (10+ objective-aligned CTAs)
8. **Caption Library** (5 distinct styles: Storytelling, Problem-Solution, Short & Punchy, Educational, Curiosity-Based)
9. **Filming Guide** (Smartphone camera angle, lighting, background, styling, B-roll, close-ups, transitions, sound, text safe zones)
10. **Content Repurposing Matrix** (12 formats from 15s/30s/45s/60s ads to Reels, Shorts, Static, Carousel, Story)
11. **A/B Testing Plan** (Hypothesis matrix covering Hook, Format, CTA, Video Length, Messaging + priority tiers)
12. **Quality Assurance Rubric** (1–10 scoring across 10 criteria per script + weakest-script revision notes)
13. **Top 3 Recommended Ads** (Priority launch selection with platform & primary metric)
`;

export const HOOK_GENERATOR_PROMPT_MD = `# Modular Prompt: Scroll-Stopping Hook Generator

## Objective
Generate at least **15 distinct 0–3 second hooks** for \`{{PRODUCT_NAME}}\` tailored to \`{{TARGET_AUDIENCE}}\` (\`{{AWARENESS_LEVEL}}\`).

## Required Categories (Minimum 2 per Category)
1. **Problem-Based**: Name a visceral daily frustration without exaggeration.
2. **Curiosity**: Open an honest information gap that resolves through product demo.
3. **Personal Discovery**: Frame as a genuine everyday find or habit shift.
4. **Relatable**: Call out a specific behavior or POV scenario.
5. **Contrarian**: Challenge an expensive or overcomplicated conventional habit truthfully.
6. **Demonstration**: Lead immediately with visual proof or surprising product action in frame 1.
7. **Social Proof**: Reference real peer curiosity or verified customer questions—never invent review counts or viral claims.

## Output Columns per Hook
- Hook Category
- Spoken / Opening Line (max 18 words for natural 3-second delivery)
- Visual Cue (what happens on screen in seconds 0–2)
- Psychological Trigger
`;

export const SCRIPT_GENERATOR_PROMPT_MD = `# Modular Prompt: UGC Video Script & Production Generator

## Objective
Generate **5 complete short-form UGC scripts** for \`{{PRODUCT_NAME}}\`, each using a different creative positioning angle (e.g., Demonstration, Problem → Solution, Objection Handling, Contrarian, Day-in-the-Life).

## 6-Scene Architecture
| Time | Scene Purpose | Guidelines |
|---|---|---|
| 0–3 sec | Hook | Interrupt scroll immediately via visual + spoken hook |
| 3–8 sec | Problem / Context | Establish relatable situation or friction |
| 8–15 sec | Product Introduction | Introduce product naturally inside the real moment |
| 15–25 sec | Demonstration / Experience | Show concrete usage & why the feature matters |
| 25–30 sec | Benefit / Result | Specific, truthful outcome—zero fake claims |
| 30–35 sec | Natural CTA | Low-pressure, objective-aligned next step |

## Additions Required Per Script
- **3 Alternative Hooks** (distinct psychological angles + target audience + performance rationale)
- **Smartphone Filming Sheet** (camera angle, window lighting, B-roll, close-ups, audio, overlay safe zone)
- **3 Retention Editing Techniques** (exact timestamp + execution note)
- **10-Criterion QA Rubric** (1–10 scores + weakest-link revision note)
`;

export const CAPTION_GENERATOR_PROMPT_MD = `# Modular Prompt: Direct-Response Caption & CTA Generator

## Objective
Create **5 distinct social captions** and **10+ objective-aligned CTAs** for \`{{PRODUCT_NAME}}\` in \`{{BRAND_VOICE}}\`.

## Caption Styles
1. **Storytelling**: Grounded personal narrative introducing the product naturally.
2. **Problem-Solution**: Crisp friction statement followed by practical product resolution.
3. **Short and Punchy**: 10–18 words maximum; immediate clarity.
4. **Educational**: Useful craft, workflow, or consumer insight behind the product.
5. **Curiosity-Based**: Honest intrigue encouraging viewers to check the link or watch the demo.

## Guardrails
- Match brand category voice (D2C, Local, SaaS, Premium, or Creator).
- Include 2–4 clean, relevant hashtags maximum—avoid hashtag stuffing.
- Never invent guarantees, countdown timers, or unverified metrics.
`;

export const PLATFORM_ADAPTATION_PROMPT_MD = `# Modular Prompt: Multi-Platform UGC Adaptation & Repurposing

## Objective
Adapt the core winning UGC concept for **Instagram Reels**, **TikTok**, **Facebook Reels**, and **YouTube Shorts**, plus build a **12-Format Repurposing Matrix**.

## Platform Nuances
- **Instagram Reels**: Aesthetic framing, saveable lifestyle/workflow value, clean top-third captions.
- **TikTok**: Native conversational delivery, immediate candor, unpolished handheld trust, zero forced slang.
- **Facebook Reels**: Explicit problem-solution framing, clear price/offer clarity, readable step labels for silent autoplay.
- **YouTube Shorts**: Tight curiosity title, rapid visual pacing (<2.5s cuts), looping ending frame.

## 12-Format Repurposing Checklist
15s Ad · 30s Ad · 45s Ad · 60s Ad · Instagram Reel · TikTok · Facebook Reel · YouTube Short · Static Headline · Carousel Concept · Story Ad · Short Caption.
`;

export const PRODUCT_BRIEF_TEMPLATE_MD = `# Product & Brand Input Brief Template

## 1. Basic Information
- **Product or Brand Name:** [Enter name]
- **Product Category:** [e.g., Portable Coffee Gear / Local Bakery / B2B SaaS]
- **Product Description:** [1–3 clear sentences explaining what it is and how it works]
- **Price (if relevant):** [e.g., $79 USD / $29/mo]
- **Website or Product Link:** [https://...]
- **Business Type:** [D2C Product Brand | Local Business | SaaS Brand | Premium Brand | Creator Brand]
- **Brand Identity & Personality:** [3–5 descriptive traits]

## 2. Target Audience
- **Age Group & Demographics:** [e.g., 24–42, urban commuters]
- **Location:** [Global / Region / Local radius]
- **Lifestyle & Interests:** [Daily routines and hobbies]
- **Top Pain Points:** [List 3–5 concrete frustrations]
- **Desires & Buying Motivations:** [What outcome do they want?]
- **Common Objections:** [Why might they hesitate to buy?]
- **Awareness Level:** [Unaware | Problem Aware | Solution Aware | Product Aware | Most Aware]

## 3. Product Truth & Proof
- **Main Features:** [Factual product specs only]
- **Primary Benefits:** [Practical outcomes for buyer]
- **Unique Selling Proposition (USP):** [Single clearest differentiator]
- **Competitor Alternatives:** [What buyers currently use instead]
- **Product Limitations (Honesty Check):** [What the product does NOT do]
- **Demonstrable Visual Features:** [What looks compelling on camera in 3 seconds?]
- **Verified Proof Points / Feedback:** [Real verified quotes/specs only; leave blank if none]

## 4. Marketing Parameters
- **Campaign Objective:** [Purchase | Lead Generation | App/SaaS Trial | Engagement | Awareness]
- **Target Platforms:** [Instagram Reels, TikTok, Facebook Reels, YouTube Shorts]
- **Preferred Ad Duration:** [15s | 30s | 45s | 60s]
- **Brand Tone & Desired Style:** [e.g., Handheld candid demo]
- **Production Constraints:** [e.g., Smartphone + natural daylight only]
`;

export const CONTENT_BRIEF_TEMPLATE_MD = `# Creator UGC Content Brief Template

## Campaign Snapshot
- **Product:** \`{{PRODUCT_NAME}}\`
- **Primary Angle:** \`{{CREATIVE_ANGLE}}\`
- **Target Viewer:** \`{{TARGET_AUDIENCE}}\`
- **Goal / CTA:** \`{{PRIMARY_CTA}}\`

## Non-Negotiable Visual Checklist
- [ ] Show product or core problem within first **1.5 seconds**
- [ ] Film vertical **9:16** at 1080p (clean lens, natural window light)
- [ ] Keep text overlays inside **upper-middle safe zone** (clear of platform UI)
- [ ] Capture **2–3 raw B-roll close-ups** for pacing cutaways
- [ ] Keep tone conversational—no announcer voice

## Claims & Compliance Guardrails
- **Say:** Verified specs, honest first-impression observations, real setup steps.
- **Do Not Say:** Fabricated percentages, guaranteed outcomes, fake scarcity ("only 2 left today!").
`;

export const CREATIVE_TESTING_TEMPLATE_MD = `# Creative A/B Testing & QA Tracking Template

## Weekly Testing Matrix
| Test ID | Variable | Version A (Control) | Version B (Challenger) | Hypothesis | Primary Metric | Priority | Result / Next Action |
|---|---|---|---|---|---|---|---|
| AB-01 | Hook | Visual Demo Hook | Pain-Point Spoken Hook | Demo hook improves 3s thumbstop | 3s View % | P1 | [Pending launch] |
| AB-02 | Format | Talking Head | Hands-Only POV | POV reduces ad fatigue | Outbound CTR | P1 | [Pending launch] |
| AB-03 | Messaging | Convenience Angle | Price Anchor Angle | Price anchor lowers CPA | CPA | P2 | [Pending launch] |

## Pre-Launch QA Scoring Rubric (1–10)
Score every script before filming:
1. Hook strength · 2. Authenticity · 3. Relatability · 4. Clarity · 5. Product integration
6. Demonstration value · 7. Emotional connection · 8. CTA effectiveness · 9. Platform suitability · 10. Conversion potential

*Rule: Any script scoring below 7 on Hook Strength or Authenticity must be rewritten before production.*
`;

export const DOC_OVERVIEW_MD = `# Project Overview: AI Content Marketing Using UGC Ads

## Problem Statement
Brands, local businesses, SaaS teams, and independent creators know short-form UGC outperforms glossy studio commercials—yet producing consistent hooks, platform-native scripts, filming instructions, and A/B test plans takes hours of creative strategy work per product. Generic AI prompts often produce robotic, repetitive copy filled with corporate clichés and fabricated claims.

## Solution
This project implements a structured, psychology-grounded **AI UGC Content Marketing System** combining:
1. A strict 4-part **Business & Product Intake Framework**
2. A **Truthfulness Guardrail Layer** preventing hallucinated testimonials or fake metrics
3. A **13-Section Production Deliverable Engine** generating creative strategy, 15+ categorized hooks, 5 timecoded smartphone scripts, 15 alternative hooks, 4 platform adaptations, 10+ CTAs, 5 caption styles, 12 repurposing formats, an A/B test plan, and a 10-point QA audit.
`;

export const DOC_PROMPT_ENG_MD = `# Prompt Engineering Methodology

## Architectural Choices
1. **Role Priming + Constraints**: Instead of asking for "5 TikTok scripts," the master prompt separates *Creative Strategy* (audience psychology, pain points, desires, USP, positioning) BEFORE script generation so hooks and dialogue reflect genuine consumer insight.
2. **Modular Prompt Decomposition**: Breaking Hook Generation, Script Generation, Captions, and Platform Adaptation into dedicated prompts allows targeted iteration without regenerating an entire pack.
3. **Negative Constraints & Anti-Hype Rules**: Explicitly banning corporate filler, fake urgency, and unverified numbers keeps generated UGC grounded and legally compliant.
4. **Structured Schema Output**: In the interactive application, Gemini \`gemini-4-hydrogen\` enforces a strict JSON \`responseSchema\` guaranteeing consistent 6-scene tables, QA rubrics, and A/B test matrices every run.
`;

export const DOC_WORKFLOW_MD = `# End-to-End AI UGC Production Workflow

1. **Step 1 — Intake & Truth Audit**: Complete the 4-group product brief (Basic, Audience, Product Truth, Marketing). Mark missing proof with \`[VERIFY]\`.
2. **Step 2 — Creative Strategy Synthesis**: Identify 5 pain points, 5 desires, USP, and primary positioning angle.
3. **Step 3 — Hook Matrix Expansion**: Generate 15+ hooks across 7 psychological categories.
4. **Step 4 — Script & Production Sheet Generation**: Build 5 distinct scripts with 6 timecoded scenes, smartphone filming directions, and 3 retention techniques each.
5. **Step 5 — QA Rubric Self-Critique**: Score every script 1–10 across 10 criteria; refine the weakest element before filming.
6. **Step 6 — Platform Adaptation & Repurposing**: Tailor copy for Instagram Reels, TikTok, Facebook Reels, and YouTube Shorts.
7. **Step 7 — Controlled A/B Launch**: Test Top 3 Recommended Ads first using P1 Hook and Format splits.
`;

export const DOC_TESTING_MD = `# Multi-Category System Testing Report

To validate adaptability across business models, the prompt system was tested across four distinct verticals:

| Test Case | Brand / Product | Category | Brand Voice | Primary Conversion Goal |
|---|---|---|---|---|
| Case 1 | **LumenPress Go** | D2C Product Brand | Conversational, tactile, benefit-focused | Online checkout ($79) |
| Case 2 | **Hearth & Crumb** | Local Business | Friendly, neighborhood-rooted, transparent | Weekend Box pre-order ($24) & foot traffic |
| Case 3 | **RelayDesk** | SaaS Brand | Helpful, intelligent, zero-jargon clarity | 14-day free trial sign-up |
| Case 4 | **Fieldnote Studio** | Creator Brand | Personal, candid, anti-hustle storytelling | Self-paced workshop enrollment ($89) |

## Cross-Vertical Adaptation Findings
- **D2C Hardware** requires immediate visual demonstration (live crema pour) and objection removal (20-second rinse).
- **Local Businesses** win with hyper-local street callouts ("Maple Street"), sensory ASMR, and practical convenience (skipping Saturday lines).
- **B2B SaaS** converts best through contrarian workflow insights ("Stop inviting clients into internal boards") and 125%-zoomed mobile/UI proof.
- **Creator Brands** rely heavily on vulnerability, personal confessions, and anti-guru realism rather than polished sales pitches.
`;

export const DOC_AB_STRATEGY_MD = `# A/B Testing Strategy & Metric Hierarchy

## Testing Order of Operations
1. **P1 — Hook & First 3 Seconds**: Test visual demonstration hooks vs. spoken pain-point hooks first. Hook retention drives downstream CPC and CPA more than any other variable.
2. **P1 — Creative Format**: Compare Creator Talking Head vs. Hands-Only POV / Screen Walkthrough.
3. **P2 — Core Messaging Angle**: Pit convenience/time savings against price anchoring or status outcomes.
4. **P2 — Video Length**: Compare rapid 15-second cuts against 30–45 second objection-handling narratives.
5. **P3 — CTA & Caption Variations**: Optimize outbound CTR once winning creative hooks stabilize.

*Note: All performance metrics listed in testing plans are measurement recommendations for live media buying—never fabricated historical analytics.*
`;

export const CREATIVE_REFERENCES_MD = `# Creative & Tool Reference Guide

## Recommended Production Stack
- **Strategy & Scripting**: Gemini (\`gemini-4-hydrogen\` / \`gemini-4-neon\`), Claude, ChatGPT
- **Short-Form Editing & Captions**: CapCut (auto-captions, J-cuts, safe-zone templates)
- **Static & Carousel Design**: Canva (4:5 and 1:1 companion static variants)
- **Experimental B-Roll Concepts**: Runway / Pika (only when clearly disclosed; real product footage preferred for UGC trust)
- **Documentation & Testing Logs**: Google Docs, Google Sheets, GitHub

## Smartphone Filming Baseline
- Shoot **1080p / 30fps or 60fps vertical (9:16)**
- Wipe smartphone lens before every take
- Position subject facing or 45° to a natural daylight window
- Keep bottom 20% and right 15% of frame clear for TikTok/Reels UI overlays
`;

export function buildReadmeMd(): string {
  return `# AI Content Marketing Using UGC Ads

An end-to-end AI content marketing system, prompt engineering architecture, and interactive UGC ad studio that transforms raw product briefs into ready-to-film, conversion-focused short-form advertising packs.

---

## 1. Project Overview
**AI Content Marketing Using UGC Ads** provides marketers, founders, local businesses, and creators with a repeatable framework to produce authentic User-Generated Content (UGC) ad campaigns across **Instagram Reels, TikTok, Facebook Reels, and YouTube Shorts**.

## 2. Problem Statement
Most AI-generated ad scripts sound robotic, rely on generic corporate clichés, skip visual filming directions, and hallucinate fake statistics or testimonials. Meanwhile, hiring agencies for multi-angle creative testing is expensive for lean D2C brands, local shops, SaaS startups, and solo creators.

## 3. Project Objectives
- Standardize product, audience, and truthfulness intake before generating copy.
- Anchor every script in ethical consumer psychology (curiosity, relatability, demonstration, objection handling).
- Output complete, smartphone-filmable production sheets—not vague bullet points.
- Adapt brand voice cleanly across D2C, Local Business, SaaS, Premium, and Creator brands.
- Provide structured A/B testing matrices and 10-point QA evaluations for every script.

## 4. Target Users
- **D2C E-Commerce Brands** launching paid social creative tests
- **Local Businesses** driving neighborhood foot traffic and pre-orders
- **B2B SaaS Teams** turning product workflows into founder/user-style short video
- **Independent Creators & Educators** promoting workshops, templates, and memberships
- **UGC Creators & Performance Marketers** building client creative briefs

## 5. Tools Used
- **Google Gemini API (\`@google/genai\` \`gemini-4-hydrogen\`)** — Structured 13-section strategy & script generation
- **React + TypeScript + Express** — Interactive UGC Ad Studio workbench & live generator
- **CapCut / Smartphone Camera** — Low-budget vertical filming & retention editing workflow
- **Canva / Google Sheets / GitHub** — Static repurposing, A/B tracking, and prompt version control

## 6. AI Workflow
1. **Structured Intake** (Basic Info, Target Audience, Product Truth, Marketing Params)
2. **Creative Strategy** (5 Pain Points, 5 Desires, USP, Creative Positioning)
3. **Hook Matrix** (15+ hooks across 7 categories)
4. **Script & Production Pack** (5 multi-scene scripts + 15 alternative hooks + smartphone filming guides)
5. **Platform & Format Repurposing** (Reels, TikTok, FB Reels, Shorts + 12-format matrix)
6. **QA Audit & A/B Plan** (10-criterion scoring + P1/P2/P3 launch roadmap)

## 7. Prompt Engineering Methodology
- **Strategy-First Chaining**: Psychological analysis precedes dialogue generation.
- **Strict Truthfulness Guardrails**: Explicit prohibition against invented stats, guarantees, or fake reviews.
- **Schema-Enforced Output**: JSON Schema ensures every script outputs timecoded scenes, visual cues, and QA scores.

## 8. Features
- 4-part Business & Product Intake builder with live Gemini generation
- 4 complete pre-built industry Test Cases (D2C, Local Business, SaaS, Creator Brand)
- 15+ categorized Hook Library & 5 complete 6-scene UGC Scripts per pack
- 3 Problem-Solution Ads + 10+ objective-grouped CTAs + 5 Caption variations
- Interactive Platform Adaptation viewer (IG Reels, TikTok, FB Reels, YT Shorts)
- 12-format Content Repurposing Matrix & P1/P2/P3 A/B Testing Planner
- 10-criterion QA Scoring Rubric with automated weakest-area improvement notes
- One-click Markdown export & complete GitHub Repository \`.zip\` download

## 9. Sample Outputs
Browse complete packs inside \`examples/\`:
- \`examples/d2c_product.md\` — **LumenPress Go** (Portable Espresso Brewer)
- \`examples/local_business.md\` — **Hearth & Crumb** (Artisan Sourdough Bakery)
- \`examples/saas_product.md\` — **RelayDesk** (Passwordless Client Approval Portal)
- \`examples/creator_brand.md\` — **Fieldnote Studio** (Creative Ops Workshop by Maya Lin)

## 10. Testing Methodology
Validated across 4 distinct business models to verify voice calibration, truthfulness compliance, smartphone filming feasibility, and platform-native adaptation. See \`documentation/testing.md\`.

## 11. Limitations
- Requires human verification of any \`[VERIFY: ...]\` proof points before paid ad spend.
- Does not fabricate historical ROAS, CTR, or CPA analytics—A/B metrics are pre-launch measurement recommendations.

## 12. Future Improvements
- Direct CapCut / teleprompter script export
- Multi-language localization for international paid social teams
- Live ad-account performance feedback loop to re-weight winning hook categories

## 13. How to Use the Prompt System
1. Copy \`templates/product_brief.md\` and fill in factual product details.
2. Run \`prompts/master_prompt.md\` (or use the interactive **Generator** tab in the studio).
3. Review the QA Rubric scores and verify any \`[VERIFY]\` notes.
4. Film the **Top 3 Recommended Ads** first using the included smartphone filming guides.

## 14. Example Input
\`Product: LumenPress Go ($79) | Category: Portable Espresso | Audience: Remote workers & travelers (24–42) | USP: Manual 18-bar espresso with real crema, 390g, zero batteries or pods.\`

## 15. Example Generated Output
See \`outputs/ad_content_pack.md\`, \`outputs/hooks.md\`, \`outputs/ugc_scripts.md\`, and \`outputs/captions.md\`.
`;
}

export function buildRepoFiles(activePack?: UgcContentPack): RepoFileNode[] {
  const referencePack = activePack ?? BUILT_IN_TEST_CASES[0];

  return [
    {
      path: 'AI-UGC-Content-Marketing/README.md',
      folder: 'root',
      filename: 'README.md',
      description: 'Complete portfolio-ready project documentation (15 sections).',
      content: buildReadmeMd(),
    },
    {
      path: 'AI-UGC-Content-Marketing/prompts/master_prompt.md',
      folder: 'prompts',
      filename: 'master_prompt.md',
      description: 'End-to-end 13-section UGC strategy, script, and QA system prompt.',
      content: MASTER_PROMPT_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/prompts/hook_generator.md',
      folder: 'prompts',
      filename: 'hook_generator.md',
      description: 'Modular 7-category scroll-stopping hook prompt.',
      content: HOOK_GENERATOR_PROMPT_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/prompts/ugc_script_generator.md',
      folder: 'prompts',
      filename: 'ugc_script_generator.md',
      description: '6-scene smartphone script & filming sheet prompt.',
      content: SCRIPT_GENERATOR_PROMPT_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/prompts/caption_generator.md',
      folder: 'prompts',
      filename: 'caption_generator.md',
      description: '5-style caption and objective-aligned CTA prompt.',
      content: CAPTION_GENERATOR_PROMPT_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/prompts/platform_adaptation.md',
      folder: 'prompts',
      filename: 'platform_adaptation.md',
      description: 'Platform-native adaptation & 12-format repurposing prompt.',
      content: PLATFORM_ADAPTATION_PROMPT_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/templates/product_brief.md',
      folder: 'templates',
      filename: 'product_brief.md',
      description: 'Reusable 4-group business, audience, product truth, and marketing brief.',
      content: PRODUCT_BRIEF_TEMPLATE_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/templates/content_brief.md',
      folder: 'templates',
      filename: 'content_brief.md',
      description: 'Creator-facing filming checklist and compliance guardrails.',
      content: CONTENT_BRIEF_TEMPLATE_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/templates/creative_testing_template.md',
      folder: 'templates',
      filename: 'creative_testing_template.md',
      description: 'A/B hypothesis table and 10-point QA rubric sheet.',
      content: CREATIVE_TESTING_TEMPLATE_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/examples/d2c_product.md',
      folder: 'examples',
      filename: 'd2c_product.md',
      description: 'Test Case 1: LumenPress Go (D2C Portable Espresso).',
      content: packToMarkdown(BUILT_IN_TEST_CASES[0]),
    },
    {
      path: 'AI-UGC-Content-Marketing/examples/local_business.md',
      folder: 'examples',
      filename: 'local_business.md',
      description: 'Test Case 2: Hearth & Crumb (Local Artisan Bakery).',
      content: packToMarkdown(BUILT_IN_TEST_CASES[1]),
    },
    {
      path: 'AI-UGC-Content-Marketing/examples/saas_product.md',
      folder: 'examples',
      filename: 'saas_product.md',
      description: 'Test Case 3: RelayDesk (B2B SaaS Client Approval Portal).',
      content: packToMarkdown(BUILT_IN_TEST_CASES[2]),
    },
    {
      path: 'AI-UGC-Content-Marketing/examples/creator_brand.md',
      folder: 'examples',
      filename: 'creator_brand.md',
      description: 'Test Case 4: Fieldnote Studio by Maya Lin (Creator Education).',
      content: packToMarkdown(BUILT_IN_TEST_CASES[3]),
    },
    {
      path: 'AI-UGC-Content-Marketing/outputs/hooks.md',
      folder: 'outputs',
      filename: 'hooks.md',
      description: `Exported Hook Library for active pack (${referencePack.brief.productName}).`,
      content: hooksToMarkdown(referencePack),
    },
    {
      path: 'AI-UGC-Content-Marketing/outputs/ugc_scripts.md',
      folder: 'outputs',
      filename: 'ugc_scripts.md',
      description: `Exported 6-scene UGC Scripts for active pack (${referencePack.brief.productName}).`,
      content: scriptsToMarkdown(referencePack),
    },
    {
      path: 'AI-UGC-Content-Marketing/outputs/captions.md',
      folder: 'outputs',
      filename: 'captions.md',
      description: `Exported Captions & CTAs for active pack (${referencePack.brief.productName}).`,
      content: captionsToMarkdown(referencePack),
    },
    {
      path: 'AI-UGC-Content-Marketing/outputs/ad_content_pack.md',
      folder: 'outputs',
      filename: 'ad_content_pack.md',
      description: `Complete 13-section Content Pack for active pack (${referencePack.brief.productName}).`,
      content: packToMarkdown(referencePack),
    },
    {
      path: 'AI-UGC-Content-Marketing/documentation/project_overview.md',
      folder: 'documentation',
      filename: 'project_overview.md',
      description: 'Problem statement, architecture, and system goals.',
      content: DOC_OVERVIEW_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/documentation/prompt_engineering.md',
      folder: 'documentation',
      filename: 'prompt_engineering.md',
      description: 'Strategy-first chaining, negative constraints, and schema design.',
      content: DOC_PROMPT_ENG_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/documentation/workflow.md',
      folder: 'documentation',
      filename: 'workflow.md',
      description: '7-step operational workflow from intake to live A/B test.',
      content: DOC_WORKFLOW_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/documentation/testing.md',
      folder: 'documentation',
      filename: 'testing.md',
      description: 'Multi-category testing methodology across 4 business verticals.',
      content: DOC_TESTING_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/documentation/ab_testing_strategy.md',
      folder: 'documentation',
      filename: 'ab_testing_strategy.md',
      description: 'Prioritization matrix and recommended performance metrics.',
      content: DOC_AB_STRATEGY_MD,
    },
    {
      path: 'AI-UGC-Content-Marketing/assets/creative_references.md',
      folder: 'assets',
      filename: 'creative_references.md',
      description: 'Production stack and smartphone filming baseline.',
      content: CREATIVE_REFERENCES_MD,
    },
  ];
}
