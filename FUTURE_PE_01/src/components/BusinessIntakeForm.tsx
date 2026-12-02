import React from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { BusinessCategory, BusinessInput } from '../types/copy';
import { ADDITIONAL_INDUSTRY_PRESETS, INDUSTRY_TEST_CASES } from '../data/testCases';

interface BusinessIntakeFormProps {
  value: BusinessInput;
  onChange: (next: BusinessInput) => void;
  onGenerate: () => void;
  onReset: () => void;
  isGenerating: boolean;
}

const BUSINESS_CATEGORIES: BusinessCategory[] = [
  'Salon & Beauty',
  'Café & Restaurant',
  'Clinic & Healthcare',
  'Digital Agency',
  'Gym & Fitness Studio',
  'Local Service Provider',
  'Retail Store',
  'Educational Institute',
];

export const EMPTY_BUSINESS_INPUT: BusinessInput = {
  businessName: '',
  businessType: 'Salon & Beauty',
  locationAndServiceArea: '',
  targetAudience: '',
  mainProductsOrServices: '',
  uniqueSellingProposition: '',
  customerProblems: '',
  experienceAndExpertise: '',
  brandPersonality: '',
  preferredWritingTone: '',
  mainCustomerAction: '',
  contactInfo: '',
  websiteOrSocialLinks: '',
  specialOffers: '',
  testimonialsOrReviews: '',
  competitorsOrInspirations: '',
};

export const BusinessIntakeForm: React.FC<BusinessIntakeFormProps> = ({
  value,
  onChange,
  onGenerate,
  onReset,
  isGenerating,
}) => {
  const updateField = (field: keyof BusinessInput, nextVal: string) => {
    onChange({ ...value, [field]: nextVal });
  };

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    if (!selectedId) return;

    const testMatch = INDUSTRY_TEST_CASES.find((tc) => tc.id === selectedId);
    if (testMatch) {
      onChange({ ...testMatch.input });
      return;
    }

    const extraMatch = ADDITIONAL_INDUSTRY_PRESETS.find((p) => p.label === selectedId);
    if (extraMatch) {
      onChange({ ...extraMatch.input });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate();
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Business Information Intake</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            16-field questionnaire · Leave unknown items blank for safe placeholders
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Clear Form
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
        <label htmlFor="preset-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
          Load a Local Business Preset
        </label>
        <select
          id="preset-select"
          defaultValue=""
          onChange={handlePresetChange}
          className={inputClass}
        >
          <option value="" disabled>
            Select an industry example to populate all 16 fields...
          </option>
          <optgroup label="Core Tested Categories">
            {INDUSTRY_TEST_CASES.map((tc) => (
              <option key={tc.id} value={tc.id}>
                {tc.category} — {tc.input.businessName}
              </option>
            ))}
          </optgroup>
          <optgroup label="Additional Local Industries">
            {ADDITIONAL_INDUSTRY_PRESETS.map((preset) => (
              <option key={preset.label} value={preset.label}>
                {preset.label}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      {/* Group 1: Business Identity & Market */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 pb-1.5 border-b border-slate-100">
          01. Identity &amp; Local Market
        </h3>

        <div>
          <label htmlFor="businessName" className={labelClass}>
            1. Business Name <span className="text-blue-700">*</span>
          </label>
          <input
            id="businessName"
            type="text"
            required
            placeholder="e.g., Blossom & Root Hair Studio"
            value={value.businessName}
            onChange={(e) => updateField('businessName', e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="businessType" className={labelClass}>
              2. Business Type / Industry <span className="text-blue-700">*</span>
            </label>
            <select
              id="businessType"
              value={value.businessType}
              onChange={(e) => updateField('businessType', e.target.value)}
              className={inputClass}
            >
              {BUSINESS_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="locationAndServiceArea" className={labelClass}>
              3. Location &amp; Service Area
            </label>
            <input
              id="locationAndServiceArea"
              type="text"
              placeholder="e.g., Pearl District, Portland, OR"
              value={value.locationAndServiceArea}
              onChange={(e) => updateField('locationAndServiceArea', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="targetAudience" className={labelClass}>
            4. Target Audience
          </label>
          <textarea
            id="targetAudience"
            rows={2}
            placeholder="Who are your ideal local customers, their priorities, and age or household profile?"
            value={value.targetAudience}
            onChange={(e) => updateField('targetAudience', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Group 2: Services, USP & Customer Problems */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 pb-1.5 border-b border-slate-100">
          02. Services, Value &amp; Customer Pain
        </h3>

        <div>
          <label htmlFor="mainProductsOrServices" className={labelClass}>
            5. Main Products or Services <span className="text-blue-700">*</span>
          </label>
          <textarea
            id="mainProductsOrServices"
            rows={2}
            required
            placeholder="List 2–4 core services separated by commas (each gets dedicated service page copy)"
            value={value.mainProductsOrServices}
            onChange={(e) => updateField('mainProductsOrServices', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="uniqueSellingProposition" className={labelClass}>
            6. Unique Selling Proposition (USP)
          </label>
          <textarea
            id="uniqueSellingProposition"
            rows={2}
            placeholder="What genuinely makes customers choose you over nearby competitors?"
            value={value.uniqueSellingProposition}
            onChange={(e) => updateField('uniqueSellingProposition', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="customerProblems" className={labelClass}>
            7. Customer Problems You Solve
          </label>
          <textarea
            id="customerProblems"
            rows={2}
            placeholder="What frustrations or anxieties do customers face before finding you?"
            value={value.customerProblems}
            onChange={(e) => updateField('customerProblems', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="experienceAndExpertise" className={labelClass}>
            8. Business Experience &amp; Expertise
          </label>
          <input
            id="experienceAndExpertise"
            type="text"
            placeholder="Years in business, certifications, team background, or studio size"
            value={value.experienceAndExpertise}
            onChange={(e) => updateField('experienceAndExpertise', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Group 3: Brand Voice & Conversion */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 pb-1.5 border-b border-slate-100">
          03. Brand Voice &amp; Conversion Goal
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="brandPersonality" className={labelClass}>
              9. Brand Personality
            </label>
            <input
              id="brandPersonality"
              type="text"
              placeholder="e.g., Warm, practical, unhurried"
              value={value.brandPersonality}
              onChange={(e) => updateField('brandPersonality', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="preferredWritingTone" className={labelClass}>
              10. Preferred Writing Tone
            </label>
            <input
              id="preferredWritingTone"
              type="text"
              placeholder="e.g., Reassuring, conversational, strategic"
              value={value.preferredWritingTone}
              onChange={(e) => updateField('preferredWritingTone', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="mainCustomerAction" className={labelClass}>
            11. Main Customer Action Desired
          </label>
          <input
            id="mainCustomerAction"
            type="text"
            placeholder="e.g., Book a New-Guest Visit, Order Ahead, Request a Quote"
            value={value.mainCustomerAction}
            onChange={(e) => updateField('mainCustomerAction', e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contactInfo" className={labelClass}>
              12. Contact Information
            </label>
            <input
              id="contactInfo"
              type="text"
              placeholder="Phone, email, street address"
              value={value.contactInfo}
              onChange={(e) => updateField('contactInfo', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="websiteOrSocialLinks" className={labelClass}>
              13. Website or Social Links
            </label>
            <input
              id="websiteOrSocialLinks"
              type="text"
              placeholder="e.g., instagram.com/yourbusiness"
              value={value.websiteOrSocialLinks}
              onChange={(e) => updateField('websiteOrSocialLinks', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Group 4: Offers, Proof & References */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 pb-1.5 border-b border-slate-100">
          04. Offers, Social Proof &amp; References
        </h3>

        <div>
          <label htmlFor="specialOffers" className={labelClass}>
            14. Special Offers or Promotions
          </label>
          <input
            id="specialOffers"
            type="text"
            placeholder="e.g., Free 15-minute consultation or first-visit perk"
            value={value.specialOffers}
            onChange={(e) => updateField('specialOffers', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="testimonialsOrReviews" className={labelClass}>
            15. Customer Testimonials or Reviews
          </label>
          <textarea
            id="testimonialsOrReviews"
            rows={2}
            placeholder="Paste verified customer quotes (if none, leave blank)"
            value={value.testimonialsOrReviews}
            onChange={(e) => updateField('testimonialsOrReviews', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="competitorsOrInspirations" className={labelClass}>
            16. Competitors or Website Inspirations
          </label>
          <input
            id="competitorsOrInspirations"
            type="text"
            placeholder="Brands or websites whose clarity and style you admire"
            value={value.competitorsOrInspirations}
            onChange={(e) => updateField('competitorsOrInspirations', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200">
        <button
          type="submit"
          disabled={isGenerating}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          {isGenerating ? 'Generating Complete Copy Package...' : 'Generate Website Copy'}
        </button>
      </div>
    </form>
  );
};
