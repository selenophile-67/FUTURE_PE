import React, { useState } from 'react';
import { ArrowRight, Building2, ChevronDown, ChevronUp, MapPin, ShieldCheck } from 'lucide-react';
import type { GeneratedWebsiteCopy } from '../types/copy';
import { INDUSTRY_TEST_CASES } from '../data/testCases';

interface LiveSitePreviewProps {
  copy: GeneratedWebsiteCopy;
  imagePath?: string;
  imageAlt?: string;
}

function resolveIndustryTheme(industry: string) {
  const lower = industry.toLowerCase();
  if (lower.includes('salon') || lower.includes('beauty')) {
    return {
      accentBg: 'bg-stone-900 hover:bg-stone-800',
      accentText: 'text-stone-800',
      softBg: 'bg-stone-50',
      heroOverlay: 'from-stone-950/75 via-stone-900/45 to-stone-900/20',
      fallbackImage: INDUSTRY_TEST_CASES[0].imagePath,
    };
  }
  if (lower.includes('café') || lower.includes('cafe') || lower.includes('restaurant')) {
    return {
      accentBg: 'bg-amber-900 hover:bg-amber-800',
      accentText: 'text-amber-900',
      softBg: 'bg-amber-50/50',
      heroOverlay: 'from-stone-950/80 via-stone-900/45 to-stone-900/20',
      fallbackImage: INDUSTRY_TEST_CASES[1].imagePath,
    };
  }
  if (lower.includes('clinic') || lower.includes('health') || lower.includes('dental')) {
    return {
      accentBg: 'bg-teal-800 hover:bg-teal-900',
      accentText: 'text-teal-800',
      softBg: 'bg-teal-50/40',
      heroOverlay: 'from-slate-950/75 via-slate-900/45 to-slate-900/20',
      fallbackImage: INDUSTRY_TEST_CASES[2].imagePath,
    };
  }
  return {
    accentBg: 'bg-blue-700 hover:bg-blue-800',
    accentText: 'text-blue-700',
    softBg: 'bg-slate-50',
    heroOverlay: 'from-slate-950/80 via-slate-900/50 to-slate-900/20',
    fallbackImage: INDUSTRY_TEST_CASES[3].imagePath,
  };
}

export const LiveSitePreview: React.FC<LiveSitePreviewProps> = ({
  copy,
  imagePath,
  imageAlt,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeActionNotice, setActiveActionNotice] = useState<string | null>(null);

  const theme = resolveIndustryTheme(copy.businessProfile.industry);
  const resolvedSrc = imagePath || theme.fallbackImage;
  const resolvedAlt =
    imageAlt ||
    copy.seoPackage.imageAltText[0] ||
    `${copy.businessProfile.businessName} in ${copy.businessProfile.location}`;

  const triggerPreviewAction = (label: string) => {
    setActiveActionNotice(`Preview Action Triggered: "${label}"`);
    setTimeout(() => setActiveActionNotice(null), 2600);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Simulated Browser Top Bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-100 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs text-slate-600 font-mono truncate">
          <span className="text-slate-400">Preview</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{copy.seoPackage.urlSlug || '/'}</span>
        </div>
        {activeActionNotice ? (
          <span className="text-xs font-medium text-blue-700 truncate">{activeActionNotice}</span>
        ) : (
          <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
            {copy.businessProfile.industry}
          </span>
        )}
      </div>

      {/* Simulated Site Header (3-zone contract) */}
      <div className="flex items-center justify-between gap-6 px-6 py-4 bg-white border-b border-slate-200">
        <span className="font-display text-base font-bold text-slate-900 whitespace-nowrap shrink-0">
          {copy.businessProfile.businessName}
        </span>
        <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600">
          <a href="#preview-services" className="hover:text-slate-900 whitespace-nowrap">
            Services
          </a>
          <a href="#preview-about" className="hover:text-slate-900 whitespace-nowrap">
            About
          </a>
          <a href="#preview-faq" className="hover:text-slate-900 whitespace-nowrap">
            FAQ
          </a>
        </div>
        <button
          type="button"
          onClick={() => triggerPreviewAction(copy.homepageCopy.hero.primaryCta)}
          className={`px-3.5 py-2 text-xs font-semibold text-white rounded-lg transition-colors whitespace-nowrap shrink-0 ${theme.accentBg}`}
        >
          {copy.homepageCopy.hero.primaryCta}
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative min-h-[340px] flex items-end bg-slate-900">
        {!imgFailed ? (
          <img
            src={resolvedSrc}
            alt={resolvedAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-300 p-6">
            <Building2 className="w-8 h-8 mb-2 text-slate-400" aria-hidden="true" />
            <span className="text-sm font-medium">{copy.businessProfile.businessName}</span>
          </div>
        )}
        <div className={`absolute inset-0 bg-gradient-to-t ${theme.heroOverlay}`} />

        <div className="relative z-10 max-w-3xl p-6 sm:p-10 space-y-3 text-white">
          <p className="text-xs font-medium text-slate-200 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.businessProfile.location}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-balance leading-tight">
            {copy.homepageCopy.hero.headline}
          </h2>
          <p className="text-sm text-slate-100 leading-relaxed max-w-2xl">
            {copy.homepageCopy.hero.subheadline}
          </p>
          <p className="text-xs text-slate-200 max-w-2xl">
            {copy.homepageCopy.hero.valueProposition}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => triggerPreviewAction(copy.homepageCopy.hero.primaryCta)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white rounded-lg transition-colors ${theme.accentBg}`}
            >
              {copy.homepageCopy.hero.primaryCta}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => triggerPreviewAction(copy.homepageCopy.hero.secondaryCta)}
              className="inline-flex items-center px-4 py-2.5 text-xs font-medium text-white bg-white/15 backdrop-blur-xs border border-white/25 rounded-lg hover:bg-white/25 transition-colors"
            >
              {copy.homepageCopy.hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Problem-Solution */}
      <div className="px-6 sm:px-10 py-10 border-b border-slate-200">
        <div className="max-w-2xl space-y-3">
          <h3 className="text-xl font-bold text-slate-900 text-balance">
            {copy.homepageCopy.problemSolution.headline}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {copy.homepageCopy.problemSolution.bodyCopy}
          </p>
        </div>
      </div>

      {/* Services Overview */}
      <div id="preview-services" className={`px-6 sm:px-10 py-10 border-b border-slate-200 ${theme.softBg}`}>
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900">How We Help</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.homepageCopy.servicesOverview.map((svc, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <h4 className="text-base font-semibold text-slate-900">{svc.serviceName}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{svc.shortDescription}</p>
                  <p className="text-xs font-medium text-slate-800 leading-relaxed pt-1">
                    {svc.customerBenefit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => triggerPreviewAction(svc.cta)}
                  className={`text-left text-xs font-semibold ${theme.accentText} hover:underline`}
                >
                  {svc.cta} &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us & About */}
      <div id="preview-about" className="px-6 sm:px-10 py-10 border-b border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900">
            {copy.homepageCopy.whyChooseUs.headline}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {copy.homepageCopy.whyChooseUs.supportingContent}
          </p>
          <ul className="space-y-2 text-sm text-slate-700 pt-1">
            {copy.homepageCopy.whyChooseUs.keyDifferentiators.map((diff, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{diff}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900">{copy.homepageCopy.aboutUs.headline}</h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {copy.homepageCopy.aboutUs.bodyCopy}
          </p>
        </div>
      </div>

      {/* Trust & Testimonials */}
      <div className="px-6 sm:px-10 py-10 border-b border-slate-200 bg-slate-50">
        <div className="max-w-3xl space-y-3">
          <h3 className="text-lg font-bold text-slate-900">
            {copy.homepageCopy.trustSection.headline}
          </h3>
          <blockquote className="text-base text-slate-800 italic leading-relaxed">
            {copy.homepageCopy.trustSection.supportingContent}
          </blockquote>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
            {copy.homepageCopy.trustSection.suggestedTrustElements.map((item, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="mr-4" aria-hidden="true">·</span>}
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Preview */}
      <div id="preview-faq" className="px-6 sm:px-10 py-10 border-b border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Common Questions</h3>
        <div className="divide-y divide-slate-200">
          {copy.faqSection.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Final CTA */}
      <div className="px-6 sm:px-10 py-10 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h3 className="text-xl font-bold text-white">{copy.homepageCopy.finalCta.headline}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {copy.homepageCopy.finalCta.supportingText}
          </p>
        </div>
        <button
          type="button"
          onClick={() => triggerPreviewAction(copy.homepageCopy.finalCta.ctaButton)}
          className="px-5 py-3 text-xs font-semibold text-slate-900 bg-white rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
        >
          {copy.homepageCopy.finalCta.ctaButton}
        </button>
      </div>
    </div>
  );
};
