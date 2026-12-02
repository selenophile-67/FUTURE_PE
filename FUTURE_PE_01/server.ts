import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';
import { GoogleGenAI, Type } from '@google/genai';
import { SYSTEM_MASTER_PROMPT, buildUserPromptFromInput } from './src/lib/masterPrompt.ts';
import type { BusinessInput } from './src/types/copy.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const websiteCopySchema = {
  type: Type.OBJECT,
  properties: {
    businessProfile: {
      type: Type.OBJECT,
      properties: {
        businessName: { type: Type.STRING },
        industry: { type: Type.STRING },
        location: { type: Type.STRING },
        targetAudience: { type: Type.STRING },
        brandVoice: { type: Type.STRING },
        uniqueValueProposition: { type: Type.STRING },
        primaryConversionGoal: { type: Type.STRING },
      },
      required: [
        'businessName',
        'industry',
        'location',
        'targetAudience',
        'brandVoice',
        'uniqueValueProposition',
        'primaryConversionGoal',
      ],
    },
    homepageCopy: {
      type: Type.OBJECT,
      properties: {
        hero: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
            valueProposition: { type: Type.STRING },
            primaryCta: { type: Type.STRING },
            secondaryCta: { type: Type.STRING },
          },
          required: ['headline', 'subheadline', 'valueProposition', 'primaryCta', 'secondaryCta'],
        },
        problemSolution: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            bodyCopy: { type: Type.STRING },
          },
          required: ['headline', 'bodyCopy'],
        },
        servicesOverview: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              serviceName: { type: Type.STRING },
              shortDescription: { type: Type.STRING },
              customerBenefit: { type: Type.STRING },
              cta: { type: Type.STRING },
            },
            required: ['serviceName', 'shortDescription', 'customerBenefit', 'cta'],
          },
        },
        whyChooseUs: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            supportingContent: { type: Type.STRING },
            keyDifferentiators: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['headline', 'supportingContent', 'keyDifferentiators'],
        },
        aboutUs: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            bodyCopy: { type: Type.STRING },
          },
          required: ['headline', 'bodyCopy'],
        },
        trustSection: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            supportingContent: { type: Type.STRING },
            suggestedTrustElements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['headline', 'supportingContent', 'suggestedTrustElements'],
        },
        finalCta: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            supportingText: { type: Type.STRING },
            ctaButton: { type: Type.STRING },
          },
          required: ['headline', 'supportingText', 'ctaButton'],
        },
      },
      required: [
        'hero',
        'problemSolution',
        'servicesOverview',
        'whyChooseUs',
        'aboutUs',
        'trustSection',
        'finalCta',
      ],
    },
    servicePages: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          serviceTitle: { type: Type.STRING },
          attentionHeadline: { type: Type.STRING },
          briefIntroduction: { type: Type.STRING },
          customerProblemOrNeed: { type: Type.STRING },
          serviceExplanation: { type: Type.STRING },
          keyBenefits: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          whatToExpect: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          whyRightChoice: { type: Type.STRING },
          faqs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                answer: { type: Type.STRING },
              },
              required: ['question', 'answer'],
            },
          },
          cta: { type: Type.STRING },
        },
        required: [
          'serviceTitle',
          'attentionHeadline',
          'briefIntroduction',
          'customerProblemOrNeed',
          'serviceExplanation',
          'keyBenefits',
          'whatToExpect',
          'whyRightChoice',
          'faqs',
          'cta',
        ],
      },
    },
    ctaLibrary: {
      type: Type.OBJECT,
      properties: {
        primaryCtas: { type: Type.ARRAY, items: { type: Type.STRING } },
        secondaryCtas: { type: Type.ARRAY, items: { type: Type.STRING } },
        ctaHeadlines: { type: Type.ARRAY, items: { type: Type.STRING } },
        ctaSupportingText: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['primaryCtas', 'secondaryCtas', 'ctaHeadlines', 'ctaSupportingText'],
    },
    faqSection: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ['question', 'answer'],
      },
    },
    seoPackage: {
      type: Type.OBJECT,
      properties: {
        seoTitle: { type: Type.STRING },
        metaDescription: { type: Type.STRING },
        primaryKeyword: { type: Type.STRING },
        secondaryKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        urlSlug: { type: Type.STRING },
        h1: { type: Type.STRING },
        suggestedH2s: { type: Type.ARRAY, items: { type: Type.STRING } },
        imageAltText: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: [
        'seoTitle',
        'metaDescription',
        'primaryKeyword',
        'secondaryKeywords',
        'urlSlug',
        'h1',
        'suggestedH2s',
        'imageAltText',
      ],
    },
    qualityReview: {
      type: Type.OBJECT,
      properties: {
        persuasiveness: { type: Type.STRING },
        customerNeedsAlignment: { type: Type.STRING },
        conversionPotential: { type: Type.STRING },
        seoImprovements: { type: Type.STRING },
        missingInformation: { type: Type.STRING },
      },
      required: [
        'persuasiveness',
        'customerNeedsAlignment',
        'conversionPotential',
        'seoImprovements',
        'missingInformation',
      ],
    },
  },
  required: [
    'businessProfile',
    'homepageCopy',
    'servicePages',
    'ctaLibrary',
    'faqSection',
    'seoPackage',
    'qualityReview',
  ],
};

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/generate', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error:
            'GEMINI_API_KEY is not configured. Please check your key in the Settings > Secrets panel.',
        });
        return;
      }

      const input = req.body as Partial<BusinessInput> | undefined;
      if (
        !input ||
        typeof input.businessName !== 'string' ||
        !input.businessName.trim() ||
        typeof input.businessType !== 'string' ||
        !input.businessType.trim() ||
        typeof input.mainProductsOrServices !== 'string' ||
        !input.mainProductsOrServices.trim()
      ) {
        res.status(400).json({
          error:
            'Please provide at least Business Name, Business Type / Industry, and Main Products or Services.',
        });
        return;
      }

      const normalizedInput: BusinessInput = {
        businessName: input.businessName.trim(),
        businessType: input.businessType.trim(),
        locationAndServiceArea: (input.locationAndServiceArea || '').trim(),
        targetAudience: (input.targetAudience || '').trim(),
        mainProductsOrServices: input.mainProductsOrServices.trim(),
        uniqueSellingProposition: (input.uniqueSellingProposition || '').trim(),
        customerProblems: (input.customerProblems || '').trim(),
        experienceAndExpertise: (input.experienceAndExpertise || '').trim(),
        brandPersonality: (input.brandPersonality || '').trim(),
        preferredWritingTone: (input.preferredWritingTone || '').trim(),
        mainCustomerAction: (input.mainCustomerAction || '').trim(),
        contactInfo: (input.contactInfo || '').trim(),
        websiteOrSocialLinks: (input.websiteOrSocialLinks || '').trim(),
        specialOffers: (input.specialOffers || '').trim(),
        testimonialsOrReviews: (input.testimonialsOrReviews || '').trim(),
        competitorsOrInspirations: (input.competitorsOrInspirations || '').trim(),
      };

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: buildUserPromptFromInput(normalizedInput),
        config: {
          systemInstruction: SYSTEM_MASTER_PROMPT,
          responseMimeType: 'application/json',
          responseSchema: websiteCopySchema,
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error: 'The AI model returned an empty response. Please try generating again.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ copy: parsed });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error while generating copy.';
      const statusCode =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;

      res.status(statusCode).json({ error: message });
    }
  });

  app.get('/api/export-project', async (_req, res) => {
    try {
      const zip = new JSZip();
      const rootFolder = zip.folder('FUTURE_PE_01');
      if (!rootFolder) {
        res.status(500).json({ error: 'Failed to create ZIP root folder.' });
        return;
      }

      const excludedDirs = new Set(['node_modules', 'dist', '.git', '.aistudio']);
      const excludedFiles = new Set(['.env', '.env.local', 'bun.lock', 'server.js']);

      const addDirToZip = (currentDir: string, relBase: string) => {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
          if (entry.isDirectory()) {
            if (excludedDirs.has(entry.name)) continue;
            const nextRel = relBase ? `${relBase}/${entry.name}` : entry.name;
            addDirToZip(path.join(currentDir, entry.name), nextRel);
          } else if (entry.isFile()) {
            if (excludedFiles.has(entry.name)) continue;
            const relFile = relBase ? `${relBase}/${entry.name}` : entry.name;
            const fileBuffer = fs.readFileSync(path.join(currentDir, entry.name));
            rootFolder.file(relFile, fileBuffer);
          }
        }
      };

      addDirToZip(__dirname, '');

      const zipBuffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
      });

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="FUTURE_PE_01.zip"');
      res.send(zipBuffer);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to package project files.';
      res.status(500).json({ error: message });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LocalCopy Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
