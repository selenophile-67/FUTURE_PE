import React, { useState } from 'react';
import { AlertCircle, Loader2, RotateCcw, Wand2 } from 'lucide-react';
import type {
  AwarenessLevel,
  BusinessCategory,
  CampaignObjective,
  ProductIntakeForm,
  TargetPlatform,
  UgcContentPack,
} from '../types/ugc';

interface IntakeGeneratorProps {
  initialForm?: ProductIntakeForm;
  presets: UgcContentPack[];
  onPackGenerated: (pack: UgcContentPack) => void;
}

const EMPTY_FORM: ProductIntakeForm = {
  productName: '',
  productCategory: '',
  productDescription: '',
  price: '',
  websiteUrl: '',
  businessType: 'D2C Product Brand',
  brandIdentity: '',
  brandPersonality: '',
  ageGroup: '24–40',
  gender: 'All genders',
  location: '',
  lifestyle: '',
  interests: '',
  painPointsInput: '',
  desiresInput: '',
  buyingMotivations: '',
  commonObjections: '',
  awarenessLevel: 'Problem Aware',
  mainFeatures: '',
  primaryBenefits: '',
  usp: '',
  competitorAlternatives: '',
  productDifferentiators: '',
  realCustomerFeedback: '',
  productLimitations: '',
  commonUseCases: '',
  demonstrableFeatures: '',
  verifiedProofPoints: '',
  campaignObjective: 'Purchase',
  primaryConversionGoal: '',
  targetPlatform: 'All Platforms',
  adDuration: '30 seconds',
  desiredContentStyle: 'Handheld smartphone routine & honest product demonstration',
  brandTone: 'Conversational, relatable, authentic, benefit-focused',
  preferredCta: '',
  budgetConstraints: 'Smartphone-only UGC production; natural daylight',
  referenceAds: '',
  creativeVariationsCount: 5,
};

const BUSINESS_TYPES: BusinessCategory[] = [
  'D2C Product Brand',
  'Local Business',
  'SaaS Brand',
  'Premium Brand',
  'Creator Brand',
];

const AWARENESS_LEVELS: AwarenessLevel[] = [
  'Unaware',
  'Problem Aware',
  'Solution Aware',
  'Product Aware',
  'Most Aware',
];

const OBJECTIVES: CampaignObjective[] = [
  'Purchase',
  'Lead Generation',
  'App / SaaS Trial',
  'Engagement',
  'Awareness',
];

const PLATFORMS: TargetPlatform[] = [
  'All Platforms',
  'Instagram Reels',
  'TikTok',
  'Facebook Reels',
  'YouTube Shorts',
];

export const IntakeGenerator: React.FC<IntakeGeneratorProps> = ({
  initialForm,
  presets,
  onPackGenerated,
}) => {
  const [form, setForm] = useState<ProductIntakeForm>(initialForm ?? EMPTY_FORM);
  const [activeGroup, setActiveGroup] = useState<'basic' | 'audience' | 'product' | 'marketing'>('basic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateField = <K extends keyof ProductIntakeForm>(
    key: K,
    value: ProductIntakeForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleLoadPreset = (pack: UgcContentPack) => {
    setForm({ ...pack.intake });
    setErrorMsg(null);
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!form.productName.trim() || !form.productDescription.trim()) {
      setErrorMsg('Please enter both a Product / Brand Name and a Product Description before generating.');
      setActiveGroup('basic');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-pack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intake: form }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate UGC content pack.');
      }
      onPackGenerated(data as UgcContentPack);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while generating the pack.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">
            4-Stage Business & Product Intake · Powered by Gemini
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Generate a Complete UGC Ad Content Pack
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Provide factual product, audience, and marketing details below. The system builds
            your creative strategy, 15+ hooks, 5 smartphone-ready scripts, platform adaptations,
            A/B test plan, and QA audit without inventing false claims.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500 mr-1">Prefill example:</span>
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleLoadPreset(p)}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {p.brief.productName}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">Generation Notice</p>
            <p>{errorMsg}</p>
          </div>
        </div>
      )}

      {/* Section Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {(
          [
            { id: 'basic', label: '01. Basic Information' },
            { id: 'audience', label: '02. Target Audience' },
            { id: 'product', label: '03. Product & Truth' },
            { id: 'marketing', label: '04. Marketing Config' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveGroup(tab.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeGroup === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        {activeGroup === 'basic' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldInput
              label="Product or Brand Name *"
              value={form.productName}
              onChange={(v) => updateField('productName', v)}
              placeholder="e.g., LumenPress Go"
              required
            />
            <FieldInput
              label="Product Category"
              value={form.productCategory}
              onChange={(v) => updateField('productCategory', v)}
              placeholder="e.g., Portable Coffee & Espresso Gear"
            />
            <div className="md:col-span-2">
              <FieldTextarea
                label="Product Description *"
                value={form.productDescription}
                onChange={(v) => updateField('productDescription', v)}
                placeholder="Describe clearly what the product or service is, how it works, and who it serves."
                rows={3}
                required
              />
            </div>
            <FieldSelect
              label="Business Type (Voice Calibration)"
              value={form.businessType}
              options={BUSINESS_TYPES}
              onChange={(v) => updateField('businessType', v as BusinessCategory)}
            />
            <FieldInput
              label="Price (if relevant)"
              value={form.price}
              onChange={(v) => updateField('price', v)}
              placeholder="e.g., $79 USD or $29/month"
            />
            <FieldInput
              label="Website or Product Link"
              value={form.websiteUrl}
              onChange={(v) => updateField('websiteUrl', v)}
              placeholder="https://..."
            />
            <FieldInput
              label="Brand Personality"
              value={form.brandPersonality}
              onChange={(v) => updateField('brandPersonality', v)}
              placeholder="e.g., Straightforward, candid, practical"
            />
            <div className="md:col-span-2">
              <FieldInput
                label="Brand Identity"
                value={form.brandIdentity}
                onChange={(v) => updateField('brandIdentity', v)}
                placeholder="How the brand looks, feels, and shows up for customers."
              />
            </div>
          </div>
        )}

        {activeGroup === 'audience' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldInput
              label="Age Group"
              value={form.ageGroup}
              onChange={(v) => updateField('ageGroup', v)}
              placeholder="e.g., 24–42"
            />
            <FieldInput
              label="Gender (if relevant to targeting)"
              value={form.gender}
              onChange={(v) => updateField('gender', v)}
              placeholder="e.g., All genders"
            />
            <FieldInput
              label="Location"
              value={form.location}
              onChange={(v) => updateField('location', v)}
              placeholder="e.g., US & Canada urban commuters, or within 8 miles"
            />
            <FieldSelect
              label="Customer Awareness Level"
              value={form.awarenessLevel}
              options={AWARENESS_LEVELS}
              onChange={(v) => updateField('awarenessLevel', v as AwarenessLevel)}
            />
            <FieldInput
              label="Lifestyle"
              value={form.lifestyle}
              onChange={(v) => updateField('lifestyle', v)}
              placeholder="Daily habits, schedule, work setup..."
            />
            <FieldInput
              label="Interests"
              value={form.interests}
              onChange={(v) => updateField('interests', v)}
              placeholder="Topics, hobbies, adjacent tools..."
            />
            <div className="md:col-span-2">
              <FieldTextarea
                label="Problems or Pain Points"
                value={form.painPointsInput}
                onChange={(v) => updateField('painPointsInput', v)}
                placeholder="What specific frustrations are they tired of dealing with?"
                rows={2}
              />
            </div>
            <FieldTextarea
              label="Desires & Aspirations"
              value={form.desiresInput}
              onChange={(v) => updateField('desiresInput', v)}
              placeholder="What outcome or feeling do they actually want?"
              rows={2}
            />
            <FieldTextarea
              label="Common Objections"
              value={form.commonObjections}
              onChange={(v) => updateField('commonObjections', v)}
              placeholder="Why might a skeptical viewer hesitate to buy or click?"
              rows={2}
            />
            <div className="md:col-span-2">
              <FieldInput
                label="Buying Motivations"
                value={form.buyingMotivations}
                onChange={(v) => updateField('buyingMotivations', v)}
                placeholder="What finally pushes them from browsing to taking action?"
              />
            </div>
          </div>
        )}

        {activeGroup === 'product' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldTextarea
              label="Main Features (Factual Only)"
              value={form.mainFeatures}
              onChange={(v) => updateField('mainFeatures', v)}
              placeholder="Concrete specs, materials, workflow steps, dimensions..."
              rows={2}
            />
            <FieldTextarea
              label="Primary Benefits"
              value={form.primaryBenefits}
              onChange={(v) => updateField('primaryBenefits', v)}
              placeholder="Practical real-world wins for the buyer."
              rows={2}
            />
            <div className="md:col-span-2">
              <FieldInput
                label="Unique Selling Proposition (USP)"
                value={form.usp}
                onChange={(v) => updateField('usp', v)}
                placeholder="What makes this distinctly better or simpler than alternatives?"
              />
            </div>
            <FieldInput
              label="Competitor Alternatives"
              value={form.competitorAlternatives}
              onChange={(v) => updateField('competitorAlternatives', v)}
              placeholder="What do customers currently use instead?"
            />
            <FieldInput
              label="Product Differentiators"
              value={form.productDifferentiators}
              onChange={(v) => updateField('productDifferentiators', v)}
              placeholder="Key structural or experiential differences."
            />
            <FieldInput
              label="Common Use Cases"
              value={form.commonUseCases}
              onChange={(v) => updateField('commonUseCases', v)}
              placeholder="Where and when does the customer reach for it?"
            />
            <FieldInput
              label="Demonstrable Features on Camera"
              value={form.demonstrableFeatures}
              onChange={(v) => updateField('demonstrableFeatures', v)}
              placeholder="What looks immediately convincing in the first 3 seconds?"
            />
            <FieldTextarea
              label="Product Limitations (Honesty Check)"
              value={form.productLimitations}
              onChange={(v) => updateField('productLimitations', v)}
              placeholder="What does it NOT do? Helps prevent exaggerated or misleading claims."
              rows={2}
            />
            <FieldTextarea
              label="Verified Proof Points / Customer Feedback"
              value={form.verifiedProofPoints}
              onChange={(v) => updateField('verifiedProofPoints', v)}
              placeholder="Only enter real verified facts or quotes. Leave blank if unverified."
              rows={2}
            />
          </div>
        )}

        {activeGroup === 'marketing' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldSelect
              label="Campaign Objective"
              value={form.campaignObjective}
              options={OBJECTIVES}
              onChange={(v) => updateField('campaignObjective', v as CampaignObjective)}
            />
            <FieldInput
              label="Primary Conversion Goal"
              value={form.primaryConversionGoal}
              onChange={(v) => updateField('primaryConversionGoal', v)}
              placeholder="e.g., Direct checkout, free trial sign-up, weekend pre-order"
            />
            <FieldSelect
              label="Primary Target Platform"
              value={form.targetPlatform}
              options={PLATFORMS}
              onChange={(v) => updateField('targetPlatform', v as TargetPlatform)}
            />
            <FieldSelect
              label="Default Script Duration"
              value={form.adDuration}
              options={['15 seconds', '30 seconds', '45 seconds', '60 seconds']}
              onChange={(v) =>
                updateField('adDuration', v as ProductIntakeForm['adDuration'])
              }
            />
            <FieldInput
              label="Desired Content Style"
              value={form.desiredContentStyle}
              onChange={(v) => updateField('desiredContentStyle', v)}
              placeholder="e.g., Handheld routine, overhead demo, candid desk review"
            />
            <FieldInput
              label="Brand Tone"
              value={form.brandTone}
              onChange={(v) => updateField('brandTone', v)}
              placeholder="e.g., Conversational, calm, anti-hype"
            />
            <FieldInput
              label="Preferred CTA"
              value={form.preferredCta}
              onChange={(v) => updateField('preferredCta', v)}
              placeholder="e.g., Try it free for 14 days below"
            />
            <FieldInput
              label="Production / Budget Constraints"
              value={form.budgetConstraints}
              onChange={(v) => updateField('budgetConstraints', v)}
              placeholder="e.g., Smartphone only, zero studio lighting"
            />
            <div className="md:col-span-2">
              <FieldInput
                label="Existing Content or Reference Ads"
                value={form.referenceAds}
                onChange={(v) => updateField('referenceAds', v)}
                placeholder="Optional style references or creative benchmarks"
              />
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span>
              {activeGroup === 'basic' && 'Step 1 of 4 · Basic product details'}
              {activeGroup === 'audience' && 'Step 2 of 4 · Audience psychology'}
              {activeGroup === 'product' && 'Step 3 of 4 · Factual proof & limits'}
              {activeGroup === 'marketing' && 'Step 4 of 4 · Channel & goal settings'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {activeGroup !== 'marketing' && (
              <button
                type="button"
                onClick={() => {
                  const order: ('basic' | 'audience' | 'product' | 'marketing')[] = [
                    'basic',
                    'audience',
                    'product',
                    'marketing',
                  ];
                  const next = order[order.indexOf(activeGroup) + 1];
                  if (next) setActiveGroup(next);
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Next Section
              </button>
            )}

            <button
              type="submit"
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Generating 13-Section Pack...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" aria-hidden="true" />
                  <span>Generate UGC Content Pack</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

interface FieldInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

const FieldInput: React.FC<FieldInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  required,
}) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-slate-700">{label}</span>
    <input
      type="text"
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
    />
  </label>
);

interface FieldTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

const FieldTextarea: React.FC<FieldTextareaProps> = ({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  required,
}) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-slate-700">{label}</span>
    <textarea
      value={value}
      required={required}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 resize-y"
    />
  </label>
);

interface FieldSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

const FieldSelect: React.FC<FieldSelectProps> = ({
  label,
  value,
  options,
  onChange,
}) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-semibold text-slate-700">{label}</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </label>
);
