# AI Content Marketing Using UGC Ads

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
- **Google Gemini API (`@google/genai` `gemini-4-hydrogen`)** — Structured 13-section strategy & script generation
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
- One-click Markdown export & complete GitHub Repository `.zip` download

## 9. Sample Outputs
Browse complete packs inside `examples/`:
- `examples/d2c_product.md` — **LumenPress Go** (Portable Espresso Brewer)
- `examples/local_business.md` — **Hearth & Crumb** (Artisan Sourdough Bakery)
- `examples/saas_product.md` — **RelayDesk** (Passwordless Client Approval Portal)
- `examples/creator_brand.md` — **Fieldnote Studio** (Creative Ops Workshop by Maya Lin)

## 10. Testing Methodology
Validated across 4 distinct business models to verify voice calibration, truthfulness compliance, smartphone filming feasibility, and platform-native adaptation. See `documentation/testing.md`.

## 11. Limitations
- Requires human verification of any `[VERIFY: ...]` proof points before paid ad spend.
- Does not fabricate historical ROAS, CTR, or CPA analytics—A/B metrics are pre-launch measurement recommendations.

## 12. Future Improvements
- Direct CapCut / teleprompter script export
- Multi-language localization for international paid social teams
- Live ad-account performance feedback loop to re-weight winning hook categories

## 13. How to Use the Prompt System
1. Copy `templates/product_brief.md` and fill in factual product details.
2. Run `prompts/master_prompt.md` (or use the interactive **Generator** tab in the studio).
3. Review the QA Rubric scores and verify any `[VERIFY]` notes.
4. Film the **Top 3 Recommended Ads** first using the included smartphone filming guides.

## 14. Example Input
`Product: LumenPress Go ($79) | Category: Portable Espresso | Audience: Remote workers & travelers (24–42) | USP: Manual 18-bar espresso with real crema, 390g, zero batteries or pods.`

## 15. Example Generated Output
See `outputs/ad_content_pack.md`, `outputs/hooks.md`, `outputs/ugc_scripts.md`, and `outputs/captions.md`.
