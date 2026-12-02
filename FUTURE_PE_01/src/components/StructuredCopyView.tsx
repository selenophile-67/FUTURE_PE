import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import type { GeneratedWebsiteCopy } from '../types/copy';

interface StructuredCopyViewProps {
  copy: GeneratedWebsiteCopy;
}

export const StructuredCopyView: React.FC<StructuredCopyViewProps> = ({ copy }) => {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const safeServiceIdx =
    selectedServiceIdx < copy.servicePages.length ? selectedServiceIdx : 0;
  const activeService = copy.servicePages[safeServiceIdx];

  const handleCopySnippet = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Business Profile */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">01. Business Profile</h3>
          <span className="text-xs text-slate-500">
            {copy.businessProfile.industry} · {copy.businessProfile.location}
          </span>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-4 text-sm">
          <div>
            <dt className="text-xs font-medium text-slate-500">Business Name</dt>
            <dd className="mt-1 font-medium text-slate-900">{copy.businessProfile.businessName}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Brand Voice</dt>
            <dd className="mt-1 text-slate-800">{copy.businessProfile.brandVoice}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Target Audience</dt>
            <dd className="mt-1 text-slate-800">{copy.businessProfile.targetAudience}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Primary Conversion Goal</dt>
            <dd className="mt-1 font-medium text-blue-700">
              {copy.businessProfile.primaryConversionGoal}
            </dd>
          </div>
          <div className="md:col-span-2">
            <dt className="text-xs font-medium text-slate-500">Unique Value Proposition</dt>
            <dd className="mt-1 text-slate-800 leading-relaxed">
              {copy.businessProfile.uniqueValueProposition}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Homepage Copy */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="pb-3 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">02. Homepage Copy</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Seven conversion-sequenced sections calibrated for local visitors
          </p>
        </div>

        {/* Hero */}
        <div className="space-y-3 pb-5 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">A. Hero Section</span>
            <button
              type="button"
              onClick={() =>
                handleCopySnippet(
                  'hero',
                  `${copy.homepageCopy.hero.headline}\n\n${copy.homepageCopy.hero.subheadline}\n\n${copy.homepageCopy.hero.valueProposition}\n\nPrimary CTA: ${copy.homepageCopy.hero.primaryCta}\nSecondary CTA: ${copy.homepageCopy.hero.secondaryCta}`
                )
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {copiedKey === 'hero' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {copiedKey === 'hero' ? 'Copied' : 'Copy Hero'}
            </button>
          </div>
          <h4 className="text-xl font-bold text-slate-900 text-balance leading-snug">
            {copy.homepageCopy.hero.headline}
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            {copy.homepageCopy.hero.subheadline}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {copy.homepageCopy.hero.valueProposition}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg whitespace-nowrap">
              Primary: {copy.homepageCopy.hero.primaryCta}
            </span>
            <span className="inline-flex items-center px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg whitespace-nowrap">
              Secondary: {copy.homepageCopy.hero.secondaryCta}
            </span>
          </div>
        </div>

        {/* Problem-Solution */}
        <div className="space-y-2 pb-5 border-b border-slate-100">
          <span className="text-xs font-semibold text-slate-500">B. Problem-Solution Section</span>
          <h4 className="text-base font-semibold text-slate-900">
            {copy.homepageCopy.problemSolution.headline}
          </h4>
          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {copy.homepageCopy.problemSolution.bodyCopy}
          </div>
        </div>

        {/* Services Overview */}
        <div className="space-y-3 pb-5 border-b border-slate-100">
          <span className="text-xs font-semibold text-slate-500">
            C. Services or Products Overview
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {copy.homepageCopy.servicesOverview.map((svc, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <h5 className="text-sm font-semibold text-slate-900">{svc.serviceName}</h5>
                  <p className="text-xs text-slate-600 leading-relaxed">{svc.shortDescription}</p>
                  <p className="text-xs text-slate-800 leading-relaxed">
                    <span className="font-semibold">Customer Benefit: </span>
                    {svc.customerBenefit}
                  </p>
                </div>
                <span className="text-xs font-semibold text-blue-700">{svc.cta} &rarr;</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us & About Us */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-5 border-b border-slate-100">
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-slate-500">
              D. Unique Value Proposition (Why Choose Us)
            </span>
            <h4 className="text-base font-semibold text-slate-900">
              {copy.homepageCopy.whyChooseUs.headline}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {copy.homepageCopy.whyChooseUs.supportingContent}
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4">
              {copy.homepageCopy.whyChooseUs.keyDifferentiators.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-slate-500">E. About Us</span>
            <h4 className="text-base font-semibold text-slate-900">
              {copy.homepageCopy.aboutUs.headline}
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {copy.homepageCopy.aboutUs.bodyCopy}
            </p>
          </div>
        </div>

        {/* Trust & Final CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-slate-500">
              F. Trust-Building &amp; Testimonials
            </span>
            <h4 className="text-base font-semibold text-slate-900">
              {copy.homepageCopy.trustSection.headline}
            </h4>
            <p className="text-sm text-slate-700 italic leading-relaxed">
              {copy.homepageCopy.trustSection.supportingContent}
            </p>
            <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
              {copy.homepageCopy.trustSection.suggestedTrustElements.map((el, idx) => (
                <li key={idx}>{el}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-slate-900 text-white rounded-lg flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-300">G. Final Call-to-Action</span>
              <h4 className="text-base font-semibold text-white">
                {copy.homepageCopy.finalCta.headline}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {copy.homepageCopy.finalCta.supportingText}
              </p>
            </div>
            <div>
              <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-slate-900 bg-white rounded-lg">
                {copy.homepageCopy.finalCta.ctaButton}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Individual Service Page Copy */}
      {copy.servicePages.length > 0 && activeService && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                03. Individual Service Page Copy
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                10-point benefit-driven page structure for each core service
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {copy.servicePages.map((sp, idx) => (
                <button
                  key={sp.serviceTitle + idx}
                  type="button"
                  onClick={() => setSelectedServiceIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    safeServiceIdx === idx
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sp.serviceTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-xs text-slate-500">Headline &amp; Introduction</span>
              <h4 className="text-lg font-bold text-slate-900 mt-0.5">
                {activeService.attentionHeadline}
              </h4>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                {activeService.briefIntroduction}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                <h5 className="text-xs font-semibold text-slate-700">Customer Problem or Need</h5>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeService.customerProblemOrNeed}
                </p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                <h5 className="text-xs font-semibold text-slate-700">How the Service Works</h5>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeService.serviceExplanation}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-xs font-semibold text-slate-700 mb-2">Key Benefits</h5>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4">
                  {activeService.keyBenefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-slate-700 mb-2">
                  What Customers Can Expect
                </h5>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4">
                  {activeService.whatToExpect.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <h5 className="text-xs font-semibold text-slate-700">
                Why {copy.businessProfile.businessName} Is the Right Choice
              </h5>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeService.whyRightChoice}
              </p>
            </div>

            {activeService.faqs.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <h5 className="text-xs font-semibold text-slate-700">Service FAQs</h5>
                <div className="space-y-2">
                  {activeService.faqs.map((f, i) => (
                    <div key={i} className="text-sm">
                      <p className="font-medium text-slate-900">{f.question}</p>
                      <p className="text-slate-600 mt-0.5">{f.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg">
                Service CTA: {activeService.cta}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* 4. CTA Library */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="pb-3 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">04. CTA Library</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Action-oriented button, headline, and supporting microcopy variations (click any to copy)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">Primary CTA Buttons (5)</h4>
            <div className="space-y-1.5">
              {copy.ctaLibrary.primaryCtas.map((cta, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCopySnippet(`p-${idx}`, cta)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-600 transition-colors"
                >
                  <span>{cta}</span>
                  <span className="text-xs text-slate-500">
                    {copiedKey === `p-${idx}` ? 'Copied' : 'Copy'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">Secondary CTA Buttons (5)</h4>
            <div className="space-y-1.5">
              {copy.ctaLibrary.secondaryCtas.map((cta, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCopySnippet(`s-${idx}`, cta)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-sm text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-400 transition-colors"
                >
                  <span>{cta}</span>
                  <span className="text-xs text-slate-500">
                    {copiedKey === `s-${idx}` ? 'Copied' : 'Copy'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-slate-100">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">CTA Headlines (3)</h4>
            <ul className="space-y-2 text-sm text-slate-800">
              {copy.ctaLibrary.ctaHeadlines.map((h, i) => (
                <li key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">CTA Supporting Text (3)</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              {copy.ctaLibrary.ctaSupportingText.map((s, i) => (
                <li key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="pb-3 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">
            05. Frequently Asked Questions ({copy.faqSection.length})
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Objection handling for booking, pricing, preparation, and local access
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {copy.faqSection.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="py-3 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                >
                  <span>
                    <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2 pl-7 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Local SEO Package */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="pb-3 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">06. Local SEO Package</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Search-snippet metadata, URL structure, headings, and accessible image alt text
          </p>
        </div>

        {/* Google SERP Preview */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
          <p className="text-xs font-mono text-slate-500 truncate">
            https://example.com{copy.seoPackage.urlSlug}
          </p>
          <p className="text-base font-medium text-blue-800">{copy.seoPackage.seoTitle}</p>
          <p className="text-xs text-slate-600 leading-relaxed">{copy.seoPackage.metaDescription}</p>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div>
            <dt className="text-xs font-medium text-slate-500 flex items-center justify-between">
              <span>SEO Title</span>
              <span className="font-mono tabular-nums text-slate-500">
                {copy.seoPackage.seoTitle.length} chars
              </span>
            </dt>
            <dd className="mt-1 text-slate-900 font-medium">{copy.seoPackage.seoTitle}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-slate-500 flex items-center justify-between">
              <span>Meta Description</span>
              <span className="font-mono tabular-nums text-slate-500">
                {copy.seoPackage.metaDescription.length} chars
              </span>
            </dt>
            <dd className="mt-1 text-slate-700">{copy.seoPackage.metaDescription}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-slate-500">Primary Keyword</dt>
            <dd className="mt-1 font-mono text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 inline-block">
              {copy.seoPackage.primaryKeyword}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-slate-500">Suggested URL Slug</dt>
            <dd className="mt-1 font-mono text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 inline-block">
              {copy.seoPackage.urlSlug}
            </dd>
          </div>

          <div className="md:col-span-2">
            <dt className="text-xs font-medium text-slate-500">Secondary Keywords</dt>
            <dd className="mt-1 text-sm text-slate-700">
              {copy.seoPackage.secondaryKeywords.join(' · ')}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-slate-500">H1 Heading</dt>
            <dd className="mt-1 text-slate-900 font-medium">{copy.seoPackage.h1}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-slate-500">Suggested H2 Headings</dt>
            <dd className="mt-1">
              <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                {copy.seoPackage.suggestedH2s.map((h2, idx) => (
                  <li key={idx}>{h2}</li>
                ))}
              </ul>
            </dd>
          </div>

          <div className="md:col-span-2">
            <dt className="text-xs font-medium text-slate-500">Image Alt Text Suggestions</dt>
            <dd className="mt-1">
              <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                {copy.seoPackage.imageAltText.map((alt, idx) => (
                  <li key={idx}>{alt}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      {/* 7. Quality Review */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="pb-3 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">07. Quality Assurance Review</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Evaluation of persuasiveness, SEO hygiene, and items needing owner confirmation
          </p>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <dt className="text-xs font-semibold text-slate-700">What Makes Copy Persuasive</dt>
            <dd className="mt-1.5 text-slate-700 leading-relaxed">
              {copy.qualityReview.persuasiveness}
            </dd>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <dt className="text-xs font-semibold text-slate-700">Customer Needs Alignment</dt>
            <dd className="mt-1.5 text-slate-700 leading-relaxed">
              {copy.qualityReview.customerNeedsAlignment}
            </dd>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <dt className="text-xs font-semibold text-slate-700">Conversion Potential</dt>
            <dd className="mt-1.5 text-slate-700 leading-relaxed">
              {copy.qualityReview.conversionPotential}
            </dd>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <dt className="text-xs font-semibold text-slate-700">SEO Improvements</dt>
            <dd className="mt-1.5 text-slate-700 leading-relaxed">
              {copy.qualityReview.seoImprovements}
            </dd>
          </div>
          <div className="md:col-span-2 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <dt className="text-xs font-semibold text-amber-900">
              Missing Information Requiring Confirmation
            </dt>
            <dd className="mt-1.5 text-amber-900 leading-relaxed">
              {copy.qualityReview.missingInformation}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};
