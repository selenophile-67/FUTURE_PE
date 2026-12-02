# Prompt Engineering Methodology

## Architectural Choices
1. **Role Priming + Constraints**: Instead of asking for "5 TikTok scripts," the master prompt separates *Creative Strategy* (audience psychology, pain points, desires, USP, positioning) BEFORE script generation so hooks and dialogue reflect genuine consumer insight.
2. **Modular Prompt Decomposition**: Breaking Hook Generation, Script Generation, Captions, and Platform Adaptation into dedicated prompts allows targeted iteration without regenerating an entire pack.
3. **Negative Constraints & Anti-Hype Rules**: Explicitly banning corporate filler, fake urgency, and unverified numbers keeps generated UGC grounded and legally compliant.
4. **Structured Schema Output**: In the interactive application, Gemini `gemini-4-hydrogen` enforces a strict JSON `responseSchema` guaranteeing consistent 6-scene tables, QA rubrics, and A/B test matrices every run.
