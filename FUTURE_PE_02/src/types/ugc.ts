export type BusinessCategory =
  | 'D2C Product Brand'
  | 'Local Business'
  | 'SaaS Brand'
  | 'Premium Brand'
  | 'Creator Brand';

export type AwarenessLevel =
  | 'Unaware'
  | 'Problem Aware'
  | 'Solution Aware'
  | 'Product Aware'
  | 'Most Aware';

export type CampaignObjective =
  | 'Purchase'
  | 'Lead Generation'
  | 'App / SaaS Trial'
  | 'Engagement'
  | 'Awareness';

export type TargetPlatform =
  | 'All Platforms'
  | 'Instagram Reels'
  | 'TikTok'
  | 'Facebook Reels'
  | 'YouTube Shorts';

export interface ProductIntakeForm {
  // 1. Basic Information
  productName: string;
  productCategory: string;
  productDescription: string;
  price: string;
  websiteUrl: string;
  businessType: BusinessCategory;
  brandIdentity: string;
  brandPersonality: string;

  // 2. Target Audience
  ageGroup: string;
  gender: string;
  location: string;
  lifestyle: string;
  interests: string;
  painPointsInput: string;
  desiresInput: string;
  buyingMotivations: string;
  commonObjections: string;
  awarenessLevel: AwarenessLevel;

  // 3. Product Information
  mainFeatures: string;
  primaryBenefits: string;
  usp: string;
  competitorAlternatives: string;
  productDifferentiators: string;
  realCustomerFeedback: string;
  productLimitations: string;
  commonUseCases: string;
  demonstrableFeatures: string;
  verifiedProofPoints: string;

  // 4. Marketing Information
  campaignObjective: CampaignObjective;
  primaryConversionGoal: string;
  targetPlatform: TargetPlatform;
  adDuration: '15 seconds' | '30 seconds' | '45 seconds' | '60 seconds';
  desiredContentStyle: string;
  brandTone: string;
  preferredCta: string;
  budgetConstraints: string;
  referenceAds: string;
  creativeVariationsCount: number;
}

export interface HookItem {
  id: string;
  category:
    | 'Problem-Based'
    | 'Curiosity'
    | 'Personal Discovery'
    | 'Relatable'
    | 'Contrarian'
    | 'Demonstration'
    | 'Social Proof';
  hookText: string;
  visualCue: string;
  psychologicalTrigger: string;
}

export interface ScriptScene {
  time: string;
  visualDirection: string;
  dialogue: string;
  onScreenText: string;
}

export interface AlternativeHook {
  hookText: string;
  psychologicalAngle: string;
  targetAudience: string;
  whyItPerformsWell: string;
}

export interface FilmingDirection {
  cameraAngle: string;
  lighting: string;
  background: string;
  creatorStyling: string;
  productPlacement: string;
  bRollIdeas: string[];
  closeUpShots: string[];
  cameraMovement: string;
  editingStyle: string;
  transitions: string;
  soundAndVoiceover: string;
  textOverlayPlacement: string;
  pacing: string;
}

export interface RetentionTechnique {
  technique: string;
  timestampOrScene: string;
  executionNote: string;
}

export interface ScriptQualityScore {
  hookStrength: number;
  authenticity: number;
  relatability: number;
  clarity: number;
  productIntegration: number;
  demonstrationValue: number;
  emotionalConnection: number;
  ctaEffectiveness: number;
  platformSuitability: number;
  conversionPotential: number;
  notes: string;
}

export interface UgcScript {
  scriptNumber: number;
  creativeAngle: string;
  creativeConcept: string;
  targetAudience: string;
  adObjective: string;
  duration: string;
  scenes: ScriptScene[];
  alternativeHooks: AlternativeHook[];
  filmingDirection: FilmingDirection;
  retentionTechniques: RetentionTechnique[];
  qaScore: ScriptQualityScore;
}

export interface ProblemSolutionAd {
  title: string;
  problem: string;
  frustration: string;
  productIntroduction: string;
  demonstration: string;
  benefit: string;
  cta: string;
}

export interface PlatformAdaptation {
  platform: 'Instagram Reels' | 'TikTok' | 'Facebook Reels' | 'YouTube Shorts';
  focusSummary: string;
  adaptedScript: string;
  titleOrHookOverlay: string;
  caption: string;
  cta: string;
  onScreenTextList: string[];
  hashtags: string[];
  editingRecommendations: string;
}

export interface CtaItem {
  objectiveGroup: 'Purchase' | 'Lead Generation' | 'Engagement' | 'App or SaaS';
  ctaText: string;
  usageContext: string;
}

export interface CaptionVariation {
  style:
    | 'Storytelling'
    | 'Problem-Solution'
    | 'Short and Punchy'
    | 'Educational'
    | 'Curiosity-Based';
  captionText: string;
  cta: string;
  hashtags: string[];
}

export interface RepurposingItem {
  format: string;
  coreAdaptation: string;
  pacingOrLength: string;
}

export interface AbTestRow {
  testId: string;
  variable: 'Hook' | 'Creative Format' | 'CTA' | 'Video Length' | 'Messaging';
  versionA: string;
  versionB: string;
  hypothesis: string;
  primaryMetric: string;
  priority: 'P1 — Test First' | 'P2 — Iterate' | 'P3 — Scale';
}

export interface RecommendedAdSummary {
  rank: number;
  scriptTitle: string;
  whyTestFirst: string;
  idealFirstPlatform: string;
  keySuccessMetric: string;
}

export interface UgcContentPack {
  id: string;
  isBuiltIn?: boolean;
  imageUrl?: string;
  createdAt: string;
  intake: ProductIntakeForm;

  // Section 1: Product & Brand Brief
  brief: {
    productName: string;
    productCategory: string;
    brand: string;
    targetAudienceSummary: string;
    mainPainPoints: string[];
    customerDesires: string[];
    uniqueSellingProposition: string;
    mainBenefits: string[];
    campaignObjective: string;
    brandVoice: string;
    truthfulnessGuardrails: string[];
  };

  // Section 2: Creative Strategy
  strategy: {
    audiencePsychology: {
      idealCustomer: string;
      experiencingProblem: string;
      frustrations: string;
      searchingFor: string;
      currentAlternatives: string;
      hesitationReasons: string;
      purchaseMotivations: string;
      desiredEmotionalOutcome: string;
    };
    coreMessage: string;
    creativePositioningAngle: string;
    positioningRationale: string;
    recommendedAngles: string[];
    primaryConversionGoal: string;
  };

  // Section 3: Hook Library (15+)
  hooks: HookItem[];

  // Section 4 & 5 & 9 & 12: UGC Video Scripts (5+)
  scripts: UgcScript[];

  // Section 11 (from master prompt): Problem-Solution Ads (3+)
  problemSolutionAds: ProblemSolutionAd[];

  // Section 6: Platform-Specific Content
  platformAdaptations: PlatformAdaptation[];

  // Section 7: CTA Library (10+)
  ctas: CtaItem[];

  // Section 8: Caption Library (5+)
  captions: CaptionVariation[];

  // Section 10: Content Repurposing (12 formats)
  repurposingMatrix: {
    coreConceptTitle: string;
    formats: RepurposingItem[];
  };

  // Section 11: A/B Testing Plan
  abTestingPlan: {
    prioritizationSummary: string;
    tests: AbTestRow[];
  };

  // Section 12: Overall QA Summary
  qualityAssuranceSummary: {
    averageScore: number;
    weakestAreaIdentified: string;
    improvementApplied: string;
  };

  // Section 13: Final Recommended Ads (Top 3)
  topRecommendedAds: RecommendedAdSummary[];
}

export interface RepoFileNode {
  path: string;
  folder: string;
  filename: string;
  description: string;
  content: string;
}
