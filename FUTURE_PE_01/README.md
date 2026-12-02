# AI Website Copy Generator for Local Businesses (LocalCopy Studio)

A complete, conversion-focused website copywriting system and interactive Gemini-powered generator built for small and medium-sized local businesses.

## Project Objective
Help local business owners—across salons, cafés, clinics, digital agencies, fitness studios, home services, retail shops, and educational institutes—turn raw business details into persuasive, SEO-ready website copy without generic AI clichés or fabricated claims.

## Tools & Stack Used
- **Google Gemini API (`@google/genai` / `gemini-4-hydrogen`)**: Server-side structured JSON copy generation using schema enforcement.
- **React 19 + TypeScript + Tailwind CSS v4**: Interactive 16-field intake workbench, live website mockup preview, and Markdown export tools.
- **Express (`server.ts`)**: Secure server-side API proxy (`/api/generate`) keeping `GEMINI_API_KEY` strictly on the server.
- **JSZip**: One-click export of the complete GitHub repository structure (`.zip`).

## Repository Structure
```text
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
```

## Quick Start
1. Set `GEMINI_API_KEY` in your environment secrets.
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open `http://localhost:3000` to fill the 16-field business questionnaire, explore the 4 industry test cases, inspect prompt templates, or export the repository bundle.
