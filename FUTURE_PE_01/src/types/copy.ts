export type BusinessCategory =
  | 'Salon & Beauty'
  | 'Café & Restaurant'
  | 'Clinic & Healthcare'
  | 'Digital Agency'
  | 'Gym & Fitness Studio'
  | 'Local Service Provider'
  | 'Retail Store'
  | 'Educational Institute';

export interface BusinessInput {
  businessName: string;
  businessType: BusinessCategory | string;
  locationAndServiceArea: string;
  targetAudience: string;
  mainProductsOrServices: string;
  uniqueSellingProposition: string;
  customerProblems: string;
  experienceAndExpertise: string;
  brandPersonality: string;
  preferredWritingTone: string;
  mainCustomerAction: string;
  contactInfo: string;
  websiteOrSocialLinks: string;
  specialOffers: string;
  testimonialsOrReviews: string;
  competitorsOrInspirations: string;
}

export interface HomepageServiceSummary {
  serviceName: string;
  shortDescription: string;
  customerBenefit: string;
  cta: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface IndividualServicePage {
  serviceTitle: string;
  attentionHeadline: string;
  briefIntroduction: string;
  customerProblemOrNeed: string;
  serviceExplanation: string;
  keyBenefits: string[];
  whatToExpect: string[];
  whyRightChoice: string;
  faqs: ServiceFaqItem[];
  cta: string;
}

export interface GeneratedWebsiteCopy {
  businessProfile: {
    businessName: string;
    industry: string;
    location: string;
    targetAudience: string;
    brandVoice: string;
    uniqueValueProposition: string;
    primaryConversionGoal: string;
  };
  homepageCopy: {
    hero: {
      headline: string;
      subheadline: string;
      valueProposition: string;
      primaryCta: string;
      secondaryCta: string;
    };
    problemSolution: {
      headline: string;
      bodyCopy: string;
    };
    servicesOverview: HomepageServiceSummary[];
    whyChooseUs: {
      headline: string;
      supportingContent: string;
      keyDifferentiators: string[];
    };
    aboutUs: {
      headline: string;
      bodyCopy: string;
    };
    trustSection: {
      headline: string;
      supportingContent: string;
      suggestedTrustElements: string[];
    };
    finalCta: {
      headline: string;
      supportingText: string;
      ctaButton: string;
    };
  };
  servicePages: IndividualServicePage[];
  ctaLibrary: {
    primaryCtas: string[];
    secondaryCtas: string[];
    ctaHeadlines: string[];
    ctaSupportingText: string[];
  };
  faqSection: ServiceFaqItem[];
  seoPackage: {
    seoTitle: string;
    metaDescription: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
    urlSlug: string;
    h1: string;
    suggestedH2s: string[];
    imageAltText: string[];
  };
  qualityReview: {
    persuasiveness: string;
    customerNeedsAlignment: string;
    conversionPotential: string;
    seoImprovements: string;
    missingInformation: string;
  };
}

export interface IndustryTestCase {
  id: 'salon' | 'cafe' | 'clinic' | 'agency';
  label: string;
  category: BusinessCategory;
  imagePath: string;
  imageAlt: string;
  toneSummary: string;
  adaptationNotes: string;
  input: BusinessInput;
  output: GeneratedWebsiteCopy;
}

export interface RepoFileDoc {
  path: string;
  folder: string;
  title: string;
  description: string;
  content: string;
}
