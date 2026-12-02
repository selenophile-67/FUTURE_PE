import type { BusinessInput, GeneratedWebsiteCopy } from '../types/copy';

export function formatBusinessInputToMarkdown(input: BusinessInput): string {
  return `# Business Information Questionnaire

1. **Business Name:** ${input.businessName || '[Not provided]'}
2. **Business Type / Industry:** ${input.businessType || '[Not provided]'}
3. **Location & Service Area:** ${input.locationAndServiceArea || '[Not provided]'}
4. **Target Audience:** ${input.targetAudience || '[Not provided]'}
5. **Main Products or Services:** ${input.mainProductsOrServices || '[Not provided]'}
6. **Unique Selling Proposition (USP):** ${input.uniqueSellingProposition || '[Not provided]'}
7. **Customer Problems Solved:** ${input.customerProblems || '[Not provided]'}
8. **Business Experience & Expertise:** ${input.experienceAndExpertise || '[Not provided]'}
9. **Brand Personality:** ${input.brandPersonality || '[Not provided]'}
10. **Preferred Writing Tone:** ${input.preferredWritingTone || '[Not provided]'}
11. **Main Customer Action Desired:** ${input.mainCustomerAction || '[Not provided]'}
12. **Contact Information:** ${input.contactInfo || '[Not provided]'}
13. **Website or Social Media Links:** ${input.websiteOrSocialLinks || '[Not provided]'}
14. **Special Offers / Promotions:** ${input.specialOffers || '[Not provided]'}
15. **Customer Testimonials / Reviews:** ${input.testimonialsOrReviews || '[Not provided]'}
16. **Competitors or Website Inspirations:** ${input.competitorsOrInspirations || '[Not provided]'}
`;
}

export function formatWebsiteCopyToMarkdown(copy: GeneratedWebsiteCopy): string {
  const { businessProfile, homepageCopy, servicePages, ctaLibrary, faqSection, seoPackage, qualityReview } = copy;

  const servicesOverviewMd = homepageCopy.servicesOverview
    .map(
      (svc) => `### ${svc.serviceName}
- **Description:** ${svc.shortDescription}
- **Key Benefit:** ${svc.customerBenefit}
- **CTA:** ${svc.cta}`
    )
    .join('\n\n');

  const servicePagesMd = servicePages
    .map(
      (sp, idx) => `## ${idx + 1}. ${sp.serviceTitle}

- **Attention-Grabbing Headline:** ${sp.attentionHeadline}
- **Brief Introduction:** ${sp.briefIntroduction}
- **Customer Problem or Need:** ${sp.customerProblemOrNeed}
- **Service Explanation:** ${sp.serviceExplanation}
- **Key Benefits:**
${sp.keyBenefits.map((b) => `  - ${b}`).join('\n')}
- **What Customers Can Expect:**
${sp.whatToExpect.map((e) => `  - ${e}`).join('\n')}
- **Why ${businessProfile.businessName} Is the Right Choice:** ${sp.whyRightChoice}
- **Service FAQs:**
${sp.faqs.map((f) => `  - **Q: ${f.question}**\n    A: ${f.answer}`).join('\n')}
- **Relevant Call-to-Action:** ${sp.cta}`
    )
    .join('\n\n---\n\n');

  return `# Business Profile

- **Business Name:** ${businessProfile.businessName}
- **Industry:** ${businessProfile.industry}
- **Location:** ${businessProfile.location}
- **Target Audience:** ${businessProfile.targetAudience}
- **Brand Voice:** ${businessProfile.brandVoice}
- **Unique Value Proposition:** ${businessProfile.uniqueValueProposition}
- **Primary Conversion Goal:** ${businessProfile.primaryConversionGoal}

---

# Homepage Copy

## Hero Section

- **Headline:** ${homepageCopy.hero.headline}
- **Subheadline:** ${homepageCopy.hero.subheadline}
- **Value Proposition:** ${homepageCopy.hero.valueProposition}
- **Primary CTA:** ${homepageCopy.hero.primaryCta}
- **Secondary CTA:** ${homepageCopy.hero.secondaryCta}

## Problem-Solution Section

- **Headline:** ${homepageCopy.problemSolution.headline}
- **Body Copy:**

${homepageCopy.problemSolution.bodyCopy}

## Services Section

${servicesOverviewMd}

## Why Choose Us?

- **Headline:** ${homepageCopy.whyChooseUs.headline}
- **Supporting Content:** ${homepageCopy.whyChooseUs.supportingContent}
- **Key Differentiators:**
${homepageCopy.whyChooseUs.keyDifferentiators.map((d) => `  - ${d}`).join('\n')}

## About Us

- **Headline:** ${homepageCopy.aboutUs.headline}
- **Body Copy:**

${homepageCopy.aboutUs.bodyCopy}

## Testimonials / Trust Section

- **Headline:** ${homepageCopy.trustSection.headline}
- **Supporting Content:** ${homepageCopy.trustSection.supportingContent}
- **Suggested Trust Elements:**
${homepageCopy.trustSection.suggestedTrustElements.map((t) => `  - ${t}`).join('\n')}

## Final CTA

- **Headline:** ${homepageCopy.finalCta.headline}
- **Supporting Text:** ${homepageCopy.finalCta.supportingText}
- **CTA Button:** ${homepageCopy.finalCta.ctaButton}

---

# Individual Service Page Copy

${servicePagesMd}

---

# CTA Library

- **Primary CTAs:**
${ctaLibrary.primaryCtas.map((c) => `  - ${c}`).join('\n')}
- **Secondary CTAs:**
${ctaLibrary.secondaryCtas.map((c) => `  - ${c}`).join('\n')}
- **CTA Headlines:**
${ctaLibrary.ctaHeadlines.map((h) => `  - ${h}`).join('\n')}
- **CTA Supporting Text:**
${ctaLibrary.ctaSupportingText.map((s) => `  - ${s}`).join('\n')}

---

# FAQ Section

${faqSection.map((f, i) => `### ${i + 1}. ${f.question}\n${f.answer}`).join('\n\n')}

---

# SEO Package

- **SEO Title:** ${seoPackage.seoTitle}
- **Meta Description:** ${seoPackage.metaDescription}
- **Primary Keyword:** ${seoPackage.primaryKeyword}
- **Secondary Keywords:** ${seoPackage.secondaryKeywords.join(', ')}
- **URL Slug:** \`${seoPackage.urlSlug}\`
- **H1:** ${seoPackage.h1}
- **Suggested H2s:**
${seoPackage.suggestedH2s.map((h) => `  - ${h}`).join('\n')}
- **Image Alt Text Suggestions:**
${seoPackage.imageAltText.map((a) => `  - ${a}`).join('\n')}

---

# Quality Review

- **What Makes the Copy Persuasive:** ${qualityReview.persuasiveness}
- **How the Copy Addresses Customer Needs:** ${qualityReview.customerNeedsAlignment}
- **How the Copy Encourages Conversions:** ${qualityReview.conversionPotential}
- **SEO Improvements:** ${qualityReview.seoImprovements}
- **Missing Information Needing Confirmation:** ${qualityReview.missingInformation}
`;
}
