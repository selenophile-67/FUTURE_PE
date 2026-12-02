import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '2mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add your Gemini API key in the Settings > Secrets panel.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const ugcPackSchema = {
  type: Type.OBJECT,
  properties: {
    brief: {
      type: Type.OBJECT,
      properties: {
        productName: { type: Type.STRING },
        productCategory: { type: Type.STRING },
        brand: { type: Type.STRING },
        targetAudienceSummary: { type: Type.STRING },
        mainPainPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
        customerDesires: { type: Type.ARRAY, items: { type: Type.STRING } },
        uniqueSellingProposition: { type: Type.STRING },
        mainBenefits: { type: Type.ARRAY, items: { type: Type.STRING } },
        campaignObjective: { type: Type.STRING },
        brandVoice: { type: Type.STRING },
        truthfulnessGuardrails: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: [
        'productName',
        'productCategory',
        'brand',
        'targetAudienceSummary',
        'mainPainPoints',
        'customerDesires',
        'uniqueSellingProposition',
        'mainBenefits',
        'campaignObjective',
        'brandVoice',
        'truthfulnessGuardrails',
      ],
    },
    strategy: {
      type: Type.OBJECT,
      properties: {
        audiencePsychology: {
          type: Type.OBJECT,
          properties: {
            idealCustomer: { type: Type.STRING },
            experiencingProblem: { type: Type.STRING },
            frustrations: { type: Type.STRING },
            searchingFor: { type: Type.STRING },
            currentAlternatives: { type: Type.STRING },
            hesitationReasons: { type: Type.STRING },
            purchaseMotivations: { type: Type.STRING },
            desiredEmotionalOutcome: { type: Type.STRING },
          },
          required: [
            'idealCustomer',
            'experiencingProblem',
            'frustrations',
            'searchingFor',
            'currentAlternatives',
            'hesitationReasons',
            'purchaseMotivations',
            'desiredEmotionalOutcome',
          ],
        },
        coreMessage: { type: Type.STRING },
        creativePositioningAngle: { type: Type.STRING },
        positioningRationale: { type: Type.STRING },
        recommendedAngles: { type: Type.ARRAY, items: { type: Type.STRING } },
        primaryConversionGoal: { type: Type.STRING },
      },
      required: [
        'audiencePsychology',
        'coreMessage',
        'creativePositioningAngle',
        'positioningRationale',
        'recommendedAngles',
        'primaryConversionGoal',
      ],
    },
    hooks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          category: { type: Type.STRING },
          hookText: { type: Type.STRING },
          visualCue: { type: Type.STRING },
          psychologicalTrigger: { type: Type.STRING },
        },
        required: ['id', 'category', 'hookText', 'visualCue', 'psychologicalTrigger'],
      },
    },
    scripts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          scriptNumber: { type: Type.INTEGER },
          creativeAngle: { type: Type.STRING },
          creativeConcept: { type: Type.STRING },
          targetAudience: { type: Type.STRING },
          adObjective: { type: Type.STRING },
          duration: { type: Type.STRING },
          scenes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                visualDirection: { type: Type.STRING },
                dialogue: { type: Type.STRING },
                onScreenText: { type: Type.STRING },
              },
              required: ['time', 'visualDirection', 'dialogue', 'onScreenText'],
            },
          },
          alternativeHooks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                hookText: { type: Type.STRING },
                psychologicalAngle: { type: Type.STRING },
                targetAudience: { type: Type.STRING },
                whyItPerformsWell: { type: Type.STRING },
              },
              required: ['hookText', 'psychologicalAngle', 'targetAudience', 'whyItPerformsWell'],
            },
          },
          filmingDirection: {
            type: Type.OBJECT,
            properties: {
              cameraAngle: { type: Type.STRING },
              lighting: { type: Type.STRING },
              background: { type: Type.STRING },
              creatorStyling: { type: Type.STRING },
              productPlacement: { type: Type.STRING },
              bRollIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
              closeUpShots: { type: Type.ARRAY, items: { type: Type.STRING } },
              cameraMovement: { type: Type.STRING },
              editingStyle: { type: Type.STRING },
              transitions: { type: Type.STRING },
              soundAndVoiceover: { type: Type.STRING },
              textOverlayPlacement: { type: Type.STRING },
              pacing: { type: Type.STRING },
            },
            required: [
              'cameraAngle',
              'lighting',
              'background',
              'creatorStyling',
              'productPlacement',
              'bRollIdeas',
              'closeUpShots',
              'cameraMovement',
              'editingStyle',
              'transitions',
              'soundAndVoiceover',
              'textOverlayPlacement',
              'pacing',
            ],
          },
          retentionTechniques: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                technique: { type: Type.STRING },
                timestampOrScene: { type: Type.STRING },
                executionNote: { type: Type.STRING },
              },
              required: ['technique', 'timestampOrScene', 'executionNote'],
            },
          },
          qaScore: {
            type: Type.OBJECT,
            properties: {
              hookStrength: { type: Type.INTEGER },
              authenticity: { type: Type.INTEGER },
              relatability: { type: Type.INTEGER },
              clarity: { type: Type.INTEGER },
              productIntegration: { type: Type.INTEGER },
              demonstrationValue: { type: Type.INTEGER },
              emotionalConnection: { type: Type.INTEGER },
              ctaEffectiveness: { type: Type.INTEGER },
              platformSuitability: { type: Type.INTEGER },
              conversionPotential: { type: Type.INTEGER },
              notes: { type: Type.STRING },
            },
            required: [
              'hookStrength',
              'authenticity',
              'relatability',
              'clarity',
              'productIntegration',
              'demonstrationValue',
              'emotionalConnection',
              'ctaEffectiveness',
              'platformSuitability',
              'conversionPotential',
              'notes',
            ],
          },
        },
        required: [
          'scriptNumber',
          'creativeAngle',
          'creativeConcept',
          'targetAudience',
          'adObjective',
          'duration',
          'scenes',
          'alternativeHooks',
          'filmingDirection',
          'retentionTechniques',
          'qaScore',
        ],
      },
    },
    problemSolutionAds: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          problem: { type: Type.STRING },
          frustration: { type: Type.STRING },
          productIntroduction: { type: Type.STRING },
          demonstration: { type: Type.STRING },
          benefit: { type: Type.STRING },
          cta: { type: Type.STRING },
        },
        required: [
          'title',
          'problem',
          'frustration',
          'productIntroduction',
          'demonstration',
          'benefit',
          'cta',
        ],
      },
    },
    platformAdaptations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          platform: { type: Type.STRING },
          focusSummary: { type: Type.STRING },
          adaptedScript: { type: Type.STRING },
          titleOrHookOverlay: { type: Type.STRING },
          caption: { type: Type.STRING },
          cta: { type: Type.STRING },
          onScreenTextList: { type: Type.ARRAY, items: { type: Type.STRING } },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
          editingRecommendations: { type: Type.STRING },
        },
        required: [
          'platform',
          'focusSummary',
          'adaptedScript',
          'titleOrHookOverlay',
          'caption',
          'cta',
          'onScreenTextList',
          'hashtags',
          'editingRecommendations',
        ],
      },
    },
    ctas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          objectiveGroup: { type: Type.STRING },
          ctaText: { type: Type.STRING },
          usageContext: { type: Type.STRING },
        },
        required: ['objectiveGroup', 'ctaText', 'usageContext'],
      },
    },
    captions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          style: { type: Type.STRING },
          captionText: { type: Type.STRING },
          cta: { type: Type.STRING },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['style', 'captionText', 'cta', 'hashtags'],
      },
    },
    repurposingMatrix: {
      type: Type.OBJECT,
      properties: {
        coreConceptTitle: { type: Type.STRING },
        formats: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              format: { type: Type.STRING },
              coreAdaptation: { type: Type.STRING },
              pacingOrLength: { type: Type.STRING },
            },
            required: ['format', 'coreAdaptation', 'pacingOrLength'],
          },
        },
      },
      required: ['coreConceptTitle', 'formats'],
    },
    abTestingPlan: {
      type: Type.OBJECT,
      properties: {
        prioritizationSummary: { type: Type.STRING },
        tests: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              testId: { type: Type.STRING },
              variable: { type: Type.STRING },
              versionA: { type: Type.STRING },
              versionB: { type: Type.STRING },
              hypothesis: { type: Type.STRING },
              primaryMetric: { type: Type.STRING },
              priority: { type: Type.STRING },
            },
            required: [
              'testId',
              'variable',
              'versionA',
              'versionB',
              'hypothesis',
              'primaryMetric',
              'priority',
            ],
          },
        },
      },
      required: ['prioritizationSummary', 'tests'],
    },
    qualityAssuranceSummary: {
      type: Type.OBJECT,
      properties: {
        averageScore: { type: Type.NUMBER },
        weakestAreaIdentified: { type: Type.STRING },
        improvementApplied: { type: Type.STRING },
      },
      required: ['averageScore', 'weakestAreaIdentified', 'improvementApplied'],
    },
    topRecommendedAds: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          rank: { type: Type.INTEGER },
          scriptTitle: { type: Type.STRING },
          whyTestFirst: { type: Type.STRING },
          idealFirstPlatform: { type: Type.STRING },
          keySuccessMetric: { type: Type.STRING },
        },
        required: [
          'rank',
          'scriptTitle',
          'whyTestFirst',
          'idealFirstPlatform',
          'keySuccessMetric',
        ],
      },
    },
  },
  required: [
    'brief',
    'strategy',
    'hooks',
    'scripts',
    'problemSolutionAds',
    'platformAdaptations',
    'ctas',
    'captions',
    'repurposingMatrix',
    'abTestingPlan',
    'qualityAssuranceSummary',
    'topRecommendedAds',
  ],
};

app.post('/api/generate-pack', async (req, res) => {
  try {
    const intake = req.body?.intake;
    if (!intake || !intake.productName || !intake.productDescription) {
      return res.status(400).json({
        error: 'Product name and product description are required to generate a UGC Content Pack.',
      });
    }

    const ai = getAiClient();

    const systemInstruction = `You are an expert AI content marketer, UGC advertising strategist, direct-response copywriter, consumer psychology specialist, and short-form video scriptwriter.
Generate a complete, authentic, smartphone-filmable UGC advertising content pack in JSON matching the exact schema.

CRITICAL RULES:
1. NEVER invent product specifications, customer testimonials, review counts, clinical statistics, guarantees, or fake scarcity/urgency. If proof points are missing, note "[VERIFY: ...]" in truthfulnessGuardrails and keep script claims grounded in provided facts.
2. Voice calibration: adapt strictly to businessType (${intake.businessType}).
3. Generate at least 5 pain points, 5 customer desires, 15 hooks spanning all 7 categories (Problem-Based, Curiosity, Personal Discovery, Relatable, Contrarian, Demonstration, Social Proof), 5 complete UGC scripts (each with 6 timecoded scenes: 0–3 sec, 3–8 sec, 8–15 sec, 15–25 sec, 25–30 sec, 30–35 sec, plus 3 alternative hooks, smartphone filming directions, 3 retention techniques, and honest 1–10 QA scores), 3 problem-solution ads, 4 platform adaptations (Instagram Reels, TikTok, Facebook Reels, YouTube Shorts), 10 CTAs across objective groups, 5 caption variations (Storytelling, Problem-Solution, Short and Punchy, Educational, Curiosity-Based), 12 repurposing formats, 5 A/B test rows (prioritized P1 — Test First, P2 — Iterate, P3 — Scale), QA summary, and Top 3 Recommended Ads.
4. Scripts must sound natural, human, and conversational—never like traditional TV commercials.`;

    const prompt = `Build a complete UGC Advertising Content Pack for this intake brief:\n${JSON.stringify(intake, null, 2)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: ugcPackSchema,
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return res.status(502).json({ error: 'Gemini returned an empty response.' });
    }

    const parsed = JSON.parse(rawText);
    return res.json({
      id: `pack-${Date.now()}`,
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
      intake,
      ...parsed,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate UGC pack.';
    console.error('Error in /api/generate-pack:', err);
    return res.status(500).json({ error: message });
  }
});

app.post('/api/generate-hooks', async (req, res) => {
  try {
    const { productName, productDescription, targetAudience, businessType, existingHooks } =
      req.body ?? {};
    if (!productName || !productDescription) {
      return res.status(400).json({ error: 'Product details are required.' });
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate 7 fresh, non-repetitive scroll-stopping 0–3 second UGC hooks (1 per category: Problem-Based, Curiosity, Personal Discovery, Relatable, Contrarian, Demonstration, Social Proof) for:
Product: ${productName}
Business Type: ${businessType}
Description: ${productDescription}
Target Audience: ${targetAudience}
Avoid duplicating these existing hooks: ${JSON.stringify(existingHooks ?? [])}
Never invent statistics or fake testimonials.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              category: { type: Type.STRING },
              hookText: { type: Type.STRING },
              visualCue: { type: Type.STRING },
              psychologicalTrigger: { type: Type.STRING },
            },
            required: ['id', 'category', 'hookText', 'visualCue', 'psychologicalTrigger'],
          },
        },
      },
    });

    const hooks = JSON.parse((response.text ?? '[]').trim());
    return res.json({ hooks });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate additional hooks.';
    console.error('Error in /api/generate-hooks:', err);
    return res.status(500).json({ error: message });
  }
});

async function startServer() {
  const port = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`UGC Ad Studio running at http://0.0.0.0:${port}`);
  });
}

startServer();
