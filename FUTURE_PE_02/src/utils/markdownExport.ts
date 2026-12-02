import type { UgcContentPack } from '../types/ugc';

export function packToMarkdown(pack: UgcContentPack): string {
  const lines: string[] = [];

  lines.push(`# UGC Advertising Content Pack: ${pack.brief.productName}`);
  lines.push('');
  lines.push(`> **Business Type:** ${pack.intake.businessType} · **Objective:** ${pack.brief.campaignObjective} · **Created:** ${new Date(pack.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}`);
  lines.push('');

  // 1. Product & Brand Brief
  lines.push('# 1. Product & Brand Brief');
  lines.push('');
  lines.push(`- **Product Name:** ${pack.brief.productName}`);
  lines.push(`- **Product Category:** ${pack.brief.productCategory}`);
  lines.push(`- **Brand:** ${pack.brief.brand}`);
  lines.push(`- **Target Audience:** ${pack.brief.targetAudienceSummary}`);
  lines.push(`- **Unique Selling Proposition:** ${pack.brief.uniqueSellingProposition}`);
  lines.push(`- **Campaign Objective:** ${pack.brief.campaignObjective}`);
  lines.push(`- **Brand Voice:** ${pack.brief.brandVoice}`);
  lines.push('');
  lines.push('### Main Pain Points');
  pack.brief.mainPainPoints.forEach((p) => lines.push(`- ${p}`));
  lines.push('');
  lines.push('### Customer Desires');
  pack.brief.customerDesires.forEach((d) => lines.push(`- ${d}`));
  lines.push('');
  lines.push('### Main Benefits');
  pack.brief.mainBenefits.forEach((b) => lines.push(`- ${b}`));
  lines.push('');
  if (pack.brief.truthfulnessGuardrails.length > 0) {
    lines.push('### Truthfulness & Verification Guardrails');
    pack.brief.truthfulnessGuardrails.forEach((g) => lines.push(`- ${g}`));
    lines.push('');
  }

  // 2. Creative Strategy
  lines.push('# 2. Creative Strategy');
  lines.push('');
  lines.push(`- **Core Message:** ${pack.strategy.coreMessage}`);
  lines.push(`- **Creative Positioning:** ${pack.strategy.creativePositioningAngle}`);
  lines.push(`- **Positioning Rationale:** ${pack.strategy.positioningRationale}`);
  lines.push(`- **Primary Conversion Goal:** ${pack.strategy.primaryConversionGoal}`);
  lines.push('');
  lines.push('### Audience Psychology');
  lines.push(`- **Ideal Customer:** ${pack.strategy.audiencePsychology.idealCustomer}`);
  lines.push(`- **Experiencing Problem:** ${pack.strategy.audiencePsychology.experiencingProblem}`);
  lines.push(`- **Frustrations:** ${pack.strategy.audiencePsychology.frustrations}`);
  lines.push(`- **Searching For:** ${pack.strategy.audiencePsychology.searchingFor}`);
  lines.push(`- **Current Alternatives:** ${pack.strategy.audiencePsychology.currentAlternatives}`);
  lines.push(`- **Why They Hesitate:** ${pack.strategy.audiencePsychology.hesitationReasons}`);
  lines.push(`- **Purchase Motivations:** ${pack.strategy.audiencePsychology.purchaseMotivations}`);
  lines.push(`- **Desired Emotional Outcome:** ${pack.strategy.audiencePsychology.desiredEmotionalOutcome}`);
  lines.push('');
  lines.push('### Recommended Advertising Angles');
  pack.strategy.recommendedAngles.forEach((a) => lines.push(`- ${a}`));
  lines.push('');

  // 3. Hook Library
  lines.push('# 3. Hook Library');
  lines.push('');
  const categories = Array.from(new Set(pack.hooks.map((h) => h.category)));
  categories.forEach((cat) => {
    lines.push(`## ${cat} Hooks`);
    pack.hooks
      .filter((h) => h.category === cat)
      .forEach((h, idx) => {
        lines.push(`${idx + 1}. **"${h.hookText}"**`);
        lines.push(`   - *Visual Cue:* ${h.visualCue}`);
        lines.push(`   - *Psychological Trigger:* ${h.psychologicalTrigger}`);
      });
    lines.push('');
  });

  // 4. UGC Video Scripts
  lines.push('# 4. UGC Video Scripts');
  lines.push('');
  pack.scripts.forEach((s) => {
    lines.push(`## Script ${s.scriptNumber}: ${s.creativeAngle}`);
    lines.push('');
    lines.push(`**Creative Concept:**  \n${s.creativeConcept}`);
    lines.push('');
    lines.push(`**Target Audience:**  \n${s.targetAudience}`);
    lines.push('');
    lines.push(`**Ad Objective:**  \n${s.adObjective}`);
    lines.push('');
    lines.push(`**Duration:**  \n${s.duration}`);
    lines.push('');
    lines.push('| Time | Visual Direction | Dialogue / Voiceover | On-Screen Text |');
    lines.push('|---|---|---|---|');
    s.scenes.forEach((sc) => {
      lines.push(
        `| ${sc.time} | ${sc.visualDirection.replace(/\|/g, '/')} | ${sc.dialogue.replace(/\|/g, '/')} | ${sc.onScreenText.replace(/\|/g, '/')} |`
      );
    });
    lines.push('');
    lines.push('### Retention Techniques');
    s.retentionTechniques.forEach((rt) => {
      lines.push(`- **${rt.technique}** (${rt.timestampOrScene}): ${rt.executionNote}`);
    });
    lines.push('');
  });

  // 5. Hook Variations
  lines.push('# 5. Hook Variations');
  lines.push('');
  pack.scripts.forEach((s) => {
    lines.push(`## Script ${s.scriptNumber} Alternative Hooks (${s.creativeAngle})`);
    s.alternativeHooks.forEach((alt, i) => {
      lines.push(`${i + 1}. **"${alt.hookText}"**`);
      lines.push(`   - **Psychological Angle:** ${alt.psychologicalAngle}`);
      lines.push(`   - **Target Audience:** ${alt.targetAudience}`);
      lines.push(`   - **Why It Performs Well:** ${alt.whyItPerformsWell}`);
    });
    lines.push('');
  });

  // Problem-Solution Ads
  lines.push('## Problem-Solution Advertisements');
  lines.push('');
  pack.problemSolutionAds.forEach((ps, idx) => {
    lines.push(`### Problem-Solution Ad ${idx + 1}: ${ps.title}`);
    lines.push(`1. **Problem:** ${ps.problem}`);
    lines.push(`2. **Frustration:** ${ps.frustration}`);
    lines.push(`3. **Product Introduction:** ${ps.productIntroduction}`);
    lines.push(`4. **Demonstration:** ${ps.demonstration}`);
    lines.push(`5. **Benefit:** ${ps.benefit}`);
    lines.push(`6. **CTA:** ${ps.cta}`);
    lines.push('');
  });

  // 6. Platform-Specific Content
  lines.push('# 6. Platform-Specific Content');
  lines.push('');
  pack.platformAdaptations.forEach((p) => {
    lines.push(`## ${p.platform}`);
    lines.push(`- **Platform Focus:** ${p.focusSummary}`);
    lines.push(`- **Hook / Title:** ${p.titleOrHookOverlay}`);
    lines.push(`- **Adapted Script:** ${p.adaptedScript}`);
    lines.push(`- **Caption:** ${p.caption}`);
    lines.push(`- **CTA:** ${p.cta}`);
    lines.push(`- **On-Screen Text:** ${p.onScreenTextList.join(' | ')}`);
    if (p.hashtags.length > 0) {
      lines.push(`- **Hashtags:** ${p.hashtags.join(' ')}`);
    }
    lines.push(`- **Editing Recommendations:** ${p.editingRecommendations}`);
    lines.push('');
  });

  // 7. CTA Library
  lines.push('# 7. CTA Library');
  lines.push('');
  pack.ctas.forEach((c, idx) => {
    lines.push(`${idx + 1}. **[${c.objectiveGroup}]** "${c.ctaText}" — *${c.usageContext}*`);
  });
  lines.push('');

  // 8. Caption Library
  lines.push('# 8. Caption Library');
  lines.push('');
  pack.captions.forEach((cap, idx) => {
    lines.push(`### Caption ${idx + 1}: ${cap.style}`);
    lines.push(cap.captionText);
    lines.push('');
    lines.push(`**CTA:** ${cap.cta}`);
    if (cap.hashtags.length > 0) {
      lines.push(`**Hashtags:** ${cap.hashtags.join(' ')}`);
    }
    lines.push('');
  });

  // 9. Filming Guide
  lines.push('# 9. Filming Guide');
  lines.push('');
  pack.scripts.forEach((s) => {
    const f = s.filmingDirection;
    lines.push(`## Script ${s.scriptNumber} Production Sheet (${s.creativeAngle})`);
    lines.push(`- **Camera Angle:** ${f.cameraAngle}`);
    lines.push(`- **Lighting:** ${f.lighting}`);
    lines.push(`- **Background:** ${f.background}`);
    lines.push(`- **Creator Styling:** ${f.creatorStyling}`);
    lines.push(`- **Product Placement:** ${f.productPlacement}`);
    lines.push(`- **B-Roll Ideas:** ${f.bRollIdeas.join('; ')}`);
    lines.push(`- **Close-Up Shots:** ${f.closeUpShots.join('; ')}`);
    lines.push(`- **Camera Movement:** ${f.cameraMovement}`);
    lines.push(`- **Editing Style & Transitions:** ${f.editingStyle} — ${f.transitions}`);
    lines.push(`- **Sound / Voiceover:** ${f.soundAndVoiceover}`);
    lines.push(`- **Text Overlay Placement:** ${f.textOverlayPlacement}`);
    lines.push(`- **Pacing:** ${f.pacing}`);
    lines.push('');
  });

  // 10. Content Repurposing
  lines.push('# 10. Content Repurposing');
  lines.push('');
  lines.push(`**Core Winning Concept:** ${pack.repurposingMatrix.coreConceptTitle}`);
  lines.push('');
  lines.push('| Format | Adaptation | Pacing / Length |');
  lines.push('|---|---|---|');
  pack.repurposingMatrix.formats.forEach((f) => {
    lines.push(`| ${f.format} | ${f.coreAdaptation.replace(/\|/g, '/')} | ${f.pacingOrLength} |`);
  });
  lines.push('');

  // 11. A/B Testing Plan
  lines.push('# 11. A/B Testing Plan');
  lines.push('');
  lines.push(pack.abTestingPlan.prioritizationSummary);
  lines.push('');
  lines.push('| Test | Variable | Version A | Version B | Hypothesis | Metric | Priority |');
  lines.push('|---|---|---|---|---|---|---|');
  pack.abTestingPlan.tests.forEach((t) => {
    lines.push(
      `| ${t.testId} | ${t.variable} | ${t.versionA} | ${t.versionB} | ${t.hypothesis} | ${t.primaryMetric} | ${t.priority} |`
    );
  });
  lines.push('');

  // 12. Quality Assurance
  lines.push('# 12. Quality Assurance');
  lines.push('');
  lines.push(`- **Average Portfolio Score:** ${pack.qualityAssuranceSummary.averageScore.toFixed(1)} / 10`);
  lines.push(`- **Weakest Area Identified:** ${pack.qualityAssuranceSummary.weakestAreaIdentified}`);
  lines.push(`- **Improvement Applied:** ${pack.qualityAssuranceSummary.improvementApplied}`);
  lines.push('');
  pack.scripts.forEach((s) => {
    const q = s.qaScore;
    lines.push(`### Script ${s.scriptNumber} Rubric (${s.creativeAngle})`);
    lines.push('| Criterion | Score |');
    lines.push('|---|---|');
    lines.push(`| Hook strength | ${q.hookStrength}/10 |`);
    lines.push(`| Authenticity | ${q.authenticity}/10 |`);
    lines.push(`| Relatability | ${q.relatability}/10 |`);
    lines.push(`| Clarity | ${q.clarity}/10 |`);
    lines.push(`| Product integration | ${q.productIntegration}/10 |`);
    lines.push(`| Demonstration value | ${q.demonstrationValue}/10 |`);
    lines.push(`| Emotional connection | ${q.emotionalConnection}/10 |`);
    lines.push(`| CTA effectiveness | ${q.ctaEffectiveness}/10 |`);
    lines.push(`| Platform suitability | ${q.platformSuitability}/10 |`);
    lines.push(`| Conversion potential | ${q.conversionPotential}/10 |`);
    lines.push('');
    lines.push(`*QA Notes:* ${q.notes}`);
    lines.push('');
  });

  // 13. Final Recommended Ads
  lines.push('# 13. Final Recommended Ads');
  lines.push('');
  pack.topRecommendedAds.forEach((rec) => {
    lines.push(`### #${rec.rank}: ${rec.scriptTitle}`);
    lines.push(`- **Why Test First:** ${rec.whyTestFirst}`);
    lines.push(`- **Ideal Starting Platform:** ${rec.idealFirstPlatform}`);
    lines.push(`- **Primary Watch Metric:** ${rec.keySuccessMetric}`);
    lines.push('');
  });

  return lines.join('\n');
}

export function hooksToMarkdown(pack: UgcContentPack): string {
  const lines = [`# Hook Library — ${pack.brief.productName}`, ''];
  const categories = Array.from(new Set(pack.hooks.map((h) => h.category)));
  categories.forEach((cat) => {
    lines.push(`## ${cat}`);
    pack.hooks
      .filter((h) => h.category === cat)
      .forEach((h, i) => {
        lines.push(`${i + 1}. "${h.hookText}" — *Visual:* ${h.visualCue} | *Trigger:* ${h.psychologicalTrigger}`);
      });
    lines.push('');
  });
  return lines.join('\n');
}

export function scriptsToMarkdown(pack: UgcContentPack): string {
  const lines = [`# UGC Video Scripts — ${pack.brief.productName}`, ''];
  pack.scripts.forEach((s) => {
    lines.push(`## Script ${s.scriptNumber}: ${s.creativeAngle} (${s.duration})`);
    lines.push(`**Concept:** ${s.creativeConcept}`);
    lines.push('');
    lines.push('| Time | Visual Direction | Dialogue / Voiceover | On-Screen Text |');
    lines.push('|---|---|---|---|');
    s.scenes.forEach((sc) => {
      lines.push(`| ${sc.time} | ${sc.visualDirection} | ${sc.dialogue} | ${sc.onScreenText} |`);
    });
    lines.push('');
  });
  return lines.join('\n');
}

export function captionsToMarkdown(pack: UgcContentPack): string {
  const lines = [`# Captions & CTAs — ${pack.brief.productName}`, ''];
  pack.captions.forEach((c, i) => {
    lines.push(`## ${i + 1}. ${c.style}`);
    lines.push(c.captionText);
    lines.push(`CTA: ${c.cta}`);
    if (c.hashtags.length > 0) lines.push(`Hashtags: ${c.hashtags.join(' ')}`);
    lines.push('');
  });
  lines.push('## CTA Variations');
  pack.ctas.forEach((c) => lines.push(`- [${c.objectiveGroup}] ${c.ctaText} — ${c.usageContext}`));
  return lines.join('\n');
}
