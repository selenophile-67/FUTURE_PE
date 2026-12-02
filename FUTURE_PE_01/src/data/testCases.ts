import type { BusinessInput, IndustryTestCase } from '../types/copy';

export const INDUSTRY_TEST_CASES: IndustryTestCase[] = [
  {
    id: 'salon',
    label: '01. Salon & Beauty',
    category: 'Salon & Beauty',
    imagePath: '/src/assets/images/test_case_salon_1796055383628.jpg',
    imageAlt:
      'Sunlit interior of Blossom & Root Hair Studio in Portland featuring oak chairs, travertine styling stations, and indoor greenery',
    toneSummary: 'Stylish, warm, personal, aspirational, and restorative',
    adaptationNotes:
      'Shifts away from generic appointment listings to emphasize scalp wellness, effortless grow-out color, and unhurried one-on-one consultations.',
    input: {
      businessName: 'Blossom & Root Hair Studio',
      businessType: 'Salon & Beauty',
      locationAndServiceArea: 'Pearl District, Portland, OR (serving Northwest Portland & Beaverton)',
      targetAudience:
        'Busy professionals and creatives aged 26–50 seeking low-maintenance, healthy hair color and calm salon visits',
      mainProductsOrServices:
        'Lived-In Dimensional Balayage, Precision Dry & Wet Haircuts, Botanical Scalp Detox Ritual',
      uniqueSellingProposition:
        'Ammonia-free botanical color paired with custom dry-cutting techniques designed to grow out gracefully for 12+ weeks.',
      customerProblems:
        'Harsh root lines that require constant salon upkeep, rushed noisy salons, and dry brittle hair after bleaching.',
      experienceAndExpertise:
        '11 years in editorial and studio haircare; certified organic color specialists; small 5-chair sunlit studio.',
      brandPersonality: 'Warm, tactile, grounded, unhurried, attentive',
      preferredWritingTone: 'Stylish, warm, personal, and reassuring',
      mainCustomerAction: 'Book a New-Guest Consultation & Color Session',
      contactInfo: '(503) 555-0148 · hello@blossomandrootpdx.com · 418 NW 11th Ave, Portland, OR',
      websiteOrSocialLinks: 'instagram.com/blossomandrootpdx',
      specialOffers: 'Complimentary 15-minute botanical scalp massage with any first-time cut or color visit.',
      testimonialsOrReviews:
        '"My balayage still looks seamless four months later, and my hair actually feels softer than before I colored it." — Hannah M., Pearl District',
      competitorsOrInspirations: 'Aesop, Crown Affair, calm boutique studios',
    },
    output: {
      businessProfile: {
        businessName: 'Blossom & Root Hair Studio',
        industry: 'Salon & Beauty',
        location: 'Pearl District, Portland, OR',
        targetAudience:
          'Busy professionals and creatives aged 26–50 seeking healthy, low-maintenance hair color and restorative care',
        brandVoice: 'Stylish, warm, personal, aspirational, and calm',
        uniqueValueProposition:
          'Ammonia-free botanical color and custom precision cuts engineered to grow out naturally for 12+ weeks.',
        primaryConversionGoal: 'Book a New-Guest Consultation & Appointment',
      },
      homepageCopy: {
        hero: {
          headline: 'Effortless Hair Color and Cuts That Grow Out Gracefully in Portland',
          subheadline:
            'A calm, five-chair botanical studio in the Pearl District crafting custom dimensional color and low-maintenance cuts tailored to your texture.',
          valueProposition:
            'Keep your hair healthy, soft, and camera-ready for months between visits—without harsh ammonia formulas or rushed salon chairs.',
          primaryCta: 'Book Your New-Guest Visit',
          secondaryCta: 'Explore Color & Cut Services',
        },
        problemSolution: {
          headline: 'Tired of High-Maintenance Roots and Loud, Rushed Appointments?',
          bodyCopy:
            'Most color appointments look great for three weeks, then leave you with a harsh grow-out line, parched ends, and another two-hour block wiped off your calendar.\n\nAt Blossom & Root, every session starts with an unhurried texture and lifestyle consultation. Using gentle, ammonia-free formulas and tailored dry-cut shaping, we create natural movement and soft dimension that stays balanced for 12 weeks or more.',
        },
        servicesOverview: [
          {
            serviceName: 'Lived-In Dimensional Balayage',
            shortDescription:
              'Hand-painted, ammonia-free highlights and root melting customized for your natural undertone.',
            customerBenefit:
              'Enjoy sun-lit brightness and depth that blends softly as it grows—cutting your salon maintenance visits in half.',
            cta: 'Reserve Balayage Session',
          },
          {
            serviceName: 'Precision Dry & Wet Haircuts',
            shortDescription:
              'Architectural shaping tailored to how your hair naturally falls, dries, and moves throughout the week.',
            customerBenefit:
              'Spend less time fighting a round brush every morning with a silhouette that holds its shape between trims.',
            cta: 'Book Your Haircut',
          },
          {
            serviceName: 'Botanical Scalp Detox Ritual',
            shortDescription:
              'Warm steam exfoliation, plant-oil acupressure massage, and micro-mist hydration therapy.',
            customerBenefit:
              'Relieve tension, clear product buildup, and restore bounce and shine from the follicle out.',
            cta: 'Add Scalp Ritual',
          },
        ],
        whyChooseUs: {
          headline: 'Thoughtful Craft Over High-Volume Turnover',
          supportingContent:
            'We designed our Pearl District studio as an antidote to assembly-line salons, pairing clean botanical chemistry with attentive, one-on-one artistry.',
          keyDifferentiators: [
            'Ammonia-free, low-tox color lines that protect hair elasticity and natural shine',
            'Five-chair sunlit studio with quiet acoustics and zero double-booking',
            '11 years of specialized experience in natural texture and seamless grow-out techniques',
            'Transparent upfront pricing and a realistic home-care plan with zero hard sells',
          ],
        },
        aboutUs: {
          headline: 'Rooted in Calm Care on NW 11th Avenue',
          bodyCopy:
            'Blossom & Root opened in Portland with a simple conviction: great hair should never cost you your hair health or your peace of mind. With over a decade behind the chair, our certified organic color specialists take the time to listen before picking up shears—crafting wearable styles that fit your real mornings, not just salon lighting.',
        },
        trustSection: {
          headline: 'Trusted by Pearl District & Northwest Portland Guests',
          supportingContent:
            '"My balayage still looks seamless four months later, and my hair actually feels softer than before I colored it." — Hannah M., Pearl District',
          suggestedTrustElements: [
            '11+ years specialized studio & editorial haircare experience',
            'Certified organic, ammonia-free color formulations',
            '[Insert Verified Google Review Count & Average Rating]',
            'Before-and-after natural-light grow-out portfolio gallery',
          ],
        },
        finalCta: {
          headline: 'Step Into a Calmer Chair This Week',
          supportingText:
            'New guests receive a complimentary 15-minute botanical scalp massage with their first cut or color appointment.',
          ctaButton: 'Claim Your New-Guest Appointment',
        },
      },
      servicePages: [
        {
          serviceTitle: 'Lived-In Dimensional Balayage',
          attentionHeadline: 'Soft, Sun-Lit Color That Looks Intentional at Week Twelve',
          briefIntroduction:
            'Skip the six-week root touch-up cycle with hand-painted dimension formulated specifically for your base shade and hair porosity.',
          customerProblemOrNeed:
            'Traditional foil highlights often leave stark regrowth bands and dry, snapped mid-shafts that demand constant toning.',
          serviceExplanation:
            'We hand-paint seamless ribbons of brightness away from the scalp, soften the transition with a custom root shadow, and seal the cuticle with bond-building botanical gloss.',
          keyBenefits: [
            'Stretches time between full color appointments to 12–16 weeks',
            'Zero harsh ammonia odor or scalp irritation',
            'Preserves softness and natural shine with plant-derived bond care',
          ],
          whatToExpect: [
            '15-minute shade and hair-history consultation with tonal swatches',
            'Custom hand-painting, botanical glossing, and warm towel rinse',
            'Blowout styling plus personalized wash-frequency guidance',
          ],
          whyRightChoice:
            'Our certified organic colorists map every highlight placement to your natural part and movement so it flatters both air-dried days and styled evenings.',
          faqs: [
            {
              question: 'How long does a lived-in balayage appointment take?',
              answer:
                'Plan for approximately [Insert Duration, e.g., 2.5 to 3 hours] including consultation, custom gloss, and styling.',
            },
            {
              question: 'Will ammonia-free lightener lift dark hair?',
              answer:
                'Yes—modern botanical cream lighteners lift cleanly while keeping the cuticle calmer and more hydrated.',
            },
          ],
          cta: 'Book Lived-In Balayage',
        },
        {
          serviceTitle: 'Precision Dry & Wet Haircuts',
          attentionHeadline: 'Get a Fresh, Confident Silhouette Built for Your Real Routine',
          briefIntroduction:
            'Personalized haircuts sculpted around your bone structure, natural wave or curl pattern, and daily styling habits.',
          customerProblemOrNeed:
            'Generic wet-only haircuts often shrink unpredictably or lose shape after your first wash at home.',
          serviceExplanation:
            'We evaluate your hair both dry in its natural fall and wet for structural balance, removing bulk without frizzing your ends.',
          keyBenefits: [
            'Takes under 10 minutes to style on busy weekday mornings',
            'Holds clean proportions for 8–10 weeks of growth',
            'Tailored framing that highlights your natural features',
          ],
          whatToExpect: [
            'Detailed lifestyle and texture consultation',
            'Relaxing botanical cleanse and scalp massage',
            'Dry-detail refinement after styling so every layer sits smoothly',
          ],
          whyRightChoice:
            'With 11 years of editorial and studio cutting experience, we cut for how you actually wear your hair—never forcing your texture to fight itself.',
          faqs: [
            {
              question: 'Should I arrive with clean, dry hair?',
              answer:
                'Arriving with clean, naturally dried hair styled as you normally wear it helps us assess your natural fall immediately.',
            },
          ],
          cta: 'Book Your Precision Cut',
        },
        {
          serviceTitle: 'Botanical Scalp Detox Ritual',
          attentionHeadline: 'Reset Your Scalp and Revive Dull, Tired Strands',
          briefIntroduction:
            'A restorative 45-minute treatment combining gentle plant exfoliation, warm micro-mist steam, and tension-melting massage.',
          customerProblemOrNeed:
            'Hard water minerals, dry shampoo buildup, and stress leave hair flat at the roots and flaky or tight at the scalp.',
          serviceExplanation:
            'Warm botanical steam softens impurities before a nutrient-rich clay and rosemary oil massage clears follicles and boosts circulation.',
          keyBenefits: [
            'Immediate lightness, volume, and natural shine at the root',
            'Soothes dry, tight scalps without heavy silicone residue',
            'Deeply calming pause in the middle of a busy week',
          ],
          whatToExpect: [
            'Microscopic scalp assessment to match botanical oils to your needs',
            '20-minute rhythmic neck, temple, and scalp acupressure massage',
            'Silky blowout finish (or add onto any cut or color)',
          ],
          whyRightChoice:
            'Every product used in our ritual is silicone-free and plant-derived, safe for color-treated and sensitive scalps.',
          faqs: [
            {
              question: 'Can I book this before a color service?',
              answer:
                'Yes, pairing a gentle detox or post-color soothing mask helps color take evenly and stay vibrant.',
            },
          ],
          cta: 'Reserve Scalp Ritual',
        },
      ],
      ctaLibrary: {
        primaryCtas: [
          'Book Your New-Guest Visit',
          'Reserve Balayage Session',
          'Claim Your Complimentary Scalp Massage',
          'Schedule a Color Consultation',
          'Book Your Haircut Today',
        ],
        secondaryCtas: [
          'Explore Service Menu & Pricing',
          'Meet Our Color Specialists',
          'View Grow-Out Portfolio',
          'Ask a Question About Your Hair',
          'Read Guest Reviews',
        ],
        ctaHeadlines: [
          'Ready for Hair That Works With Your Morning?',
          'Book Your Unhurried Studio Visit in the Pearl District',
          'Healthy Color, Calm Space, Zero Guesswork',
        ],
        ctaSupportingText: [
          'First-time guests enjoy a complimentary 15-minute botanical scalp massage with any cut or color.',
          'Not sure which color service fits your goals? Start with a free 15-minute consultation.',
          'Located on NW 11th Ave with easy neighborhood transit and street parking.',
        ],
      },
      faqSection: [
        {
          question: 'How do I know which service to book as a first-time guest?',
          answer:
            'Select "New-Guest Consultation & Color" or book a complimentary 15-minute consult. Call (503) 555-0148 if you would like help choosing.',
        },
        {
          question: 'What are your starting prices for haircuts and balayage?',
          answer:
            'Pricing varies by hair length, density, and timing: haircuts start at [Insert Haircut Starting Price] and custom balayage starts at [Insert Balayage Starting Price]. Full transparent quotes are confirmed before we mix color.',
        },
        {
          question: 'How far in advance should I book?',
          answer:
            'Weekday mornings typically have openings within [Insert Lead Time, e.g., 5–7 days]; evening and Saturday spots fill 2–3 weeks ahead.',
        },
        {
          question: 'Is parking available near the studio?',
          answer:
            'Metered street parking is directly outside on NW 11th Ave, and the streetcar stops two blocks away.',
        },
        {
          question: 'What is your cancellation or rescheduling policy?',
          answer:
            'Please give at least [Insert Notice Window, e.g., 48 hours] notice to adjust your appointment without a late fee.',
        },
        {
          question: 'Are your botanical color formulas safe for sensitive skin?',
          answer:
            'Our ammonia-free lines are formulated for gentler scalp comfort, and we offer complimentary patch tests 48 hours prior upon request.',
        },
      ],
      seoPackage: {
        seoTitle: 'Blossom & Root Hair Studio | Botanical Salon in Pearl District, Portland',
        metaDescription:
          'Effortless lived-in balayage, precision haircuts, and botanical scalp rituals in Portland’s Pearl District. Book your unhurried new-guest visit today.',
        primaryKeyword: 'botanical hair salon Pearl District Portland',
        secondaryKeywords: [
          'lived-in balayage Portland OR',
          'ammonia-free hair color Pearl District',
          'precision dry haircut Portland',
          'botanical scalp treatment Portland',
        ],
        urlSlug: '/pearl-district-portland-hair-salon',
        h1: 'Effortless Hair Color and Cuts That Grow Out Gracefully in Portland',
        suggestedH2s: [
          'Tired of High-Maintenance Roots and Loud, Rushed Appointments?',
          'Signature Botanical Color, Haircuts, and Scalp Care',
          'Why Portland Guests Choose Blossom & Root',
          'Frequently Asked Questions About Your Salon Visit',
        ],
        imageAltText: [
          'Stylist tending to a client in sunlit Blossom & Root Hair Studio in Portland’s Pearl District',
          'Warm oak chairs and travertine styling mirrors at Blossom & Root botanical salon',
          'Botanical scalp treatment oils and glass bottles on wooden studio shelving',
        ],
      },
      qualityReview: {
        persuasiveness:
          'Leads immediately with the concrete benefit ("grow out gracefully") rather than generic salon clichés, reinforced by tactile sensory phrasing.',
        customerNeedsAlignment:
          'Directly resolves the top three frustrations supplied: harsh root regrowth, rushed noisy environments, and chemical hair dryness.',
        conversionPotential:
          'Pairs clear service-level CTAs with a low-friction new-guest complimentary scalp massage incentive.',
        seoImprovements:
          'Naturally embeds Pearl District, Portland, lived-in balayage, and ammonia-free color without keyword stuffing.',
        missingInformation:
          'Confirm starting price tiers, exact appointment durations, cancellation fee notice window, and total verified Google review rating before publishing.',
      },
    },
  },
  {
    id: 'cafe',
    label: '02. Café & Roastery',
    category: 'Café & Restaurant',
    imagePath: '/src/assets/images/test_case_cafe_1796055383903.jpg',
    imageAlt:
      'Baristas pouring ceramic pour-over coffee across a solid walnut counter beside fresh croissants and sourdough loaves at Hearth & Crumb',
    toneSummary: 'Welcoming, cozy, conversational, sensory, and community-oriented',
    adaptationNotes:
      'Focuses on aroma, small-batch roasting craft, scratch sourdough baking, and unhurried morning comfort rather than corporate productivity jargon.',
    input: {
      businessName: 'Hearth & Crumb Roastery',
      businessType: 'Café & Restaurant',
      locationAndServiceArea: 'South Congress (SoCo), Austin, TX',
      targetAudience:
        'Austin locals, remote creatives, weekend brunch regulars, and home pour-over enthusiasts',
      mainProductsOrServices:
        'Small-Batch Single-Origin Pour-Overs, Scratch Sourdough Pastries & Country Loaves, Whole-Bean Coffee Subscriptions & Catering Boxes',
      uniqueSellingProposition:
        'Coffee roasted on-site three mornings a week paired with naturally leavened pastries baked from stone-milled Texas grains.',
      customerProblems:
        'Over-roasted bitter chain coffee, stale trucked-in pastries, and loud cafes with nowhere comfortable to sit.',
      experienceAndExpertise:
        'Head roaster with 9 years sourcing direct-trade farms; bakery program led by an artisan sourdough baker using 36-hour cold fermentation.',
      brandPersonality: 'Warm, grounded, neighborly, tactile, unpretentious',
      preferredWritingTone: 'Cozy, sensory, conversational, and welcoming',
      mainCustomerAction: 'Order Ahead for Pickup or Start a Local Bean Subscription',
      contactInfo: '(512) 555-0192 · hello@hearthandcrumb.com · 1904 S Congress Ave, Austin, TX',
      websiteOrSocialLinks: 'instagram.com/hearthandcrumbaustin',
      specialOffers: 'Free drip coffee or espresso shot with any whole-bean bag purchased in-store.',
      testimonialsOrReviews:
        '"The cardamom knot is still warm at 8:30 AM and their Ethiopian pour-over is the cleanest cup on South Congress." — Devon R., Austin',
      competitorsOrInspirations: 'Tartine Bakery, Verve Coffee, neighborhood European bakeries',
    },
    output: {
      businessProfile: {
        businessName: 'Hearth & Crumb Roastery',
        industry: 'Café & Restaurant',
        location: 'South Congress, Austin, TX',
        targetAudience:
          'Austin neighbors, remote workers, weekend pastry regulars, and home coffee brewers',
        brandVoice: 'Welcoming, cozy, sensory, and community-first',
        uniqueValueProposition:
          'On-site small-batch coffee roasting paired with 36-hour fermented sourdough pastries baked from Texas stone-milled grains.',
        primaryConversionGoal: 'Order Ahead for Pickup & Whole-Bean Subscriptions',
      },
      homepageCopy: {
        hero: {
          headline: 'Small-Batch Coffee and Warm Sourdough Baked Fresh Every Morning on South Congress',
          subheadline:
            'Step off S Congress Ave into the smell of freshly roasted single-origin beans, flaky brown-butter croissants, and a neighborhood counter where everyone knows your order.',
          valueProposition:
            'Roasted in-house three mornings a week and paired with scratch-made sourdough pastries—never bitter, never trucked in from a warehouse.',
          primaryCta: 'Order Ahead for Pickup',
          secondaryCta: 'Explore Today’s Roast & Menu',
        },
        problemSolution: {
          headline: 'Good Mornings Deserve Better Than Burnt Chain Coffee and Day-Old Pastry',
          bodyCopy:
            'Too many morning stops force you to choose between fast drive-thru coffee that tastes like charcoal or crowded cafes with plastic-wrapped muffins.\n\nAt Hearth & Crumb, we roast balanced, sweet-bodied coffees right behind our walnut bar and pull naturally leavened loaves and laminated pastries straight from the deck oven before sunrise.',
        },
        servicesOverview: [
          {
            serviceName: 'Single-Origin Pour-Overs & Espresso',
            shortDescription:
              'Hand-poured seasonal filter coffees and velvety espresso dialed in every morning for sweetness and clarity.',
            customerBenefit:
              'Taste bright stone fruit, cocoa, and caramel notes—without needing syrups to mask bitterness.',
            cta: 'View Coffee Menu',
          },
          {
            serviceName: 'Scratch Sourdough Pastries & Loaves',
            shortDescription:
              'Croissants, cardamom knots, and crusty country loaves fermented for 36 hours with local stone-milled flour.',
            customerBenefit:
              'Crisp, shattered golden crust with rich cultured butter flavor that stays tender and light.',
            cta: 'Pre-Order Morning Box',
          },
          {
            serviceName: 'Fresh-Roasted Beans & Team Catering',
            shortDescription:
              'Weekly Austin whole-bean subscriptions plus insulated coffee totes and pastry platters for local studios.',
            customerBenefit:
              'Bring café-quality mornings to your own kitchen table or studio team meeting with zero prep.',
            cta: 'Shop Beans & Catering',
          },
        ],
        whyChooseUs: {
          headline: 'Roasted Here. Fermented Slowly. Served Warm.',
          supportingContent:
            'Every bag on our shelf and every loaf in our pastry case is made feet from where you sip—no middlemen, no shortcuts.',
          keyDifferentiators: [
            'Roasted three mornings weekly on our in-house drum roaster for peak sweetness',
            '36-hour cold-fermented sourdough laminated with real cultured butter and Texas grains',
            'Direct-trade relationships built over 9 years of coffee sourcing',
            'Warm walnut booths, shaded patio seating, and outlets for unhurried mornings',
          ],
        },
        aboutUs: {
          headline: 'A Neighborhood Table Built Around Fire and Flour',
          bodyCopy:
            'Hearth & Crumb started when a roaster and a sourdough baker teamed up to give South Congress a real third place—somewhere you can grab a quick flat white before the school run or linger over a warm croissant and Saturday paper. Every cup is dialed in with care, and every bag of beans includes a free bar drink on the house.',
        },
        trustSection: {
          headline: 'Loved by South Congress Regulars',
          supportingContent:
            '"The cardamom knot is still warm at 8:30 AM and their Ethiopian pour-over is the cleanest cup on South Congress." — Devon R., Austin',
          suggestedTrustElements: [
            '9 years direct-trade roasting & sourcing experience',
            '100% scratch bakery using stone-milled Texas grains',
            '[Insert Google Maps Star Rating & Review Count]',
            'Weekly roast dates stamped clearly on every retail bag',
          ],
        },
        finalCta: {
          headline: 'Skip the Line—Your Morning Table Is Ready',
          supportingText:
            'Order your coffee and warm pastries ahead for quick counter pickup, or pick up a bag of whole beans and enjoy a complimentary espresso on us.',
          ctaButton: 'Start Your Pickup Order',
        },
      },
      servicePages: [
        {
          serviceTitle: 'Single-Origin Pour-Overs & Espresso',
          attentionHeadline: 'Taste Coffee That Doesn’t Need Three Pumps of Syrup to Enjoy',
          briefIntroduction:
            'Precision-brewed filter coffees and balanced espresso drinks crafted from beans roasted just days before they hit your cup.',
          customerProblemOrNeed:
            'Most high-volume shops over-roast beans to hide inconsistency, leaving your morning cup harsh, smoky, and flat.',
          serviceExplanation:
            'Our roaster profiles each harvest in small batches to highlight natural sweetness, then our baristas brew every pour-over to exact water temperature and grind weight.',
          keyBenefits: [
            'Smooth, clean finish with zero burnt aftertaste',
            'Rotating seasonal origins so there is always something bright to try',
            'House-made syrups and local milk options when you want comfort',
          ],
          whatToExpect: [
            'Friendly flavor guidance from baristas who happily explain tasting notes',
            'Freshly ground pour-overs brewed to order in 4 minutes',
            'Complimentary drip coffee or espresso with every retail bag',
          ],
          whyRightChoice:
            'With 9 years of direct-trade roasting experience, we control quality from green bean arrival to your ceramic mug.',
          faqs: [
            {
              question: 'Do you offer decaf or oat milk options?',
              answer:
                'Yes—we roast a Swiss Water Process decaf daily and steam local oat and almond milks at no extra upcharge on [Verify Milk Policy].',
            },
          ],
          cta: 'Order Coffee for Pickup',
        },
        {
          serviceTitle: 'Scratch Sourdough Pastries & Country Loaves',
          attentionHeadline: 'Naturally Leavened Bread & Pastries Still Warm From the Deck Oven',
          briefIntroduction:
            'Flaky laminated viennoiserie and crusty hearth loaves made with wild starter, stone-milled Texas wheat, and patience.',
          customerProblemOrNeed:
            'Commercial bakeries rely on dough conditioners and frozen pre-bakes that turn gummy an hour after leaving the oven.',
          serviceExplanation:
            'We ferment our doughs slowly for 36 hours so flavor deepens naturally, creating lacy open crumb and deeply caramelized crusts.',
          keyBenefits: [
            'Light, digestible sourdough fermentation with rich cultured butter aroma',
            'Baked in morning waves so pastries are fresh well past rush hour',
            'Real seasonal fillings sourced from Central Texas growers',
          ],
          whatToExpect: [
            'Rotating daily lineup: croissants, cardamom knots, seasonal danishes, country loaves',
            'Warm loaves sliced on request for home kitchens',
            'Weekend pastry boxes available for pre-order so you never miss out',
          ],
          whyRightChoice:
            'Zero frozen doughs, zero shortcuts—our bakers shape and proof every tray right inside our SoCo kitchen.',
          faqs: [
            {
              question: 'What time do country loaves come out of the oven?',
              answer:
                'First pastry pull is at [Insert Opening Time, e.g., 7:00 AM], and country loaves hit the rack at [Insert Loaf Time, e.g., 9:00 AM].',
            },
          ],
          cta: 'Reserve a Morning Pastry Box',
        },
        {
          serviceTitle: 'Whole-Bean Subscriptions & Office Catering',
          attentionHeadline: 'Bring Freshly Roasted SoCo Coffee Straight to Your Kitchen or Studio',
          briefIntroduction:
            'Never run out of fresh beans at home, or treat your Austin team to hot coffee totes and warm pastry assortments.',
          customerProblemOrNeed:
            'Grocery store coffee bags often sit on warehouse shelves for months, going stale long before you brew them.',
          serviceExplanation:
            'Every subscription bag is packed within 24 hours of roasting, and catering orders arrive hot with cups, milks, and warm pastries.',
          keyBenefits: [
            'Peak aroma and crema from beans roasted days—not months—ago',
            'Flexible pause, skip, or grind-size options at any time',
            'Effortless studio breakfast spreads with one local pickup or delivery',
          ],
          whatToExpect: [
            'Choose whole bean or custom grind (espresso, V60, French press)',
            'Pick up in-store (with a free drink!) or schedule local Austin delivery',
            'Simple online catering order confirmation 24 hours ahead',
          ],
          whyRightChoice:
            'You get direct access to our head roaster’s freshest lots plus reliable local hospitality.',
          faqs: [
            {
              question: 'How much notice do you need for team pastry boxes?',
              answer:
                'We recommend [Insert Catering Lead Time, e.g., 24 hours] notice for groups of 10 or more.',
            },
          ],
          cta: 'Start Your Bean Subscription',
        },
      ],
      ctaLibrary: {
        primaryCtas: [
          'Order Ahead for Pickup',
          'Start a Bean Subscription',
          'Reserve a Weekend Pastry Box',
          'Order Team Coffee Catering',
          'Shop Fresh-Roasted Beans',
        ],
        secondaryCtas: [
          'View Today’s Bake & Brew Menu',
          'See Roast Schedule',
          'Find Us on South Congress',
          'Ask About Dietary Options',
          'Join the Neighborhood Club',
        ],
        ctaHeadlines: [
          'Fresh Roast on the Bar. Warm Croissants on the Rack.',
          'Make Hearth & Crumb Your Morning Ritual on SoCo',
          'Great Mornings Start With Real Flour and Fresh Beans',
        ],
        ctaSupportingText: [
          'Order online in 30 seconds and pick up hot at the express counter on 1904 S Congress Ave.',
          'Grab any bag of whole beans in-store and enjoy a complimentary espresso or drip coffee.',
          'Planning a studio morning meeting? Book a pastry and coffee tote by 2 PM the day before.',
        ],
      },
      faqSection: [
        {
          question: 'What are your daily hours on South Congress?',
          answer:
            'We are open [Insert Daily Hours, e.g., Monday–Sunday, 7:00 AM to 4:00 PM]—early enough for commuters and cozy all afternoon.',
        },
        {
          question: 'Do you have Wi-Fi and seating for remote work?',
          answer:
            'Yes, we offer fast Wi-Fi, walnut booth outlets, and shaded patio tables. Peak pastry rush is typically 8:30–10:30 AM.',
        },
        {
          question: 'How does the free drink with whole-bean bags work?',
          answer:
            'Purchase any 12oz retail coffee bag at our counter and our baristas will pull a complimentary drip coffee or single espresso on the spot.',
        },
        {
          question: 'Do you offer gluten-free or vegan pastry items?',
          answer:
            'Our core croissants and loaves contain wheat and cultured butter; ask at the counter for today’s [Insert Alternative Options, e.g., almond-oat cookie or seasonal fruit bowl].',
        },
        {
          question: 'Where should I park when picking up an order?',
          answer:
            'Dedicated pickup spots are located [Insert Parking Info, e.g., behind our building off the alley / on S Congress Ave].',
        },
      ],
      seoPackage: {
        seoTitle: 'Hearth & Crumb Roastery | Fresh Coffee & Sourdough Bakery in SoCo Austin',
        metaDescription:
          'Small-batch coffee roasted in-house and 36-hour sourdough pastries baked fresh daily on South Congress in Austin, TX. Order ahead for pickup.',
        primaryKeyword: 'specialty coffee and sourdough bakery South Congress Austin',
        secondaryKeywords: [
          'small batch coffee roaster Austin TX',
          'fresh sourdough croissants SoCo',
          'order coffee pickup South Congress',
          'whole bean coffee subscription Austin',
        ],
        urlSlug: '/south-congress-austin-coffee-bakery',
        h1: 'Small-Batch Coffee and Warm Sourdough Baked Fresh Every Morning on South Congress',
        suggestedH2s: [
          'Good Mornings Deserve Better Than Burnt Chain Coffee and Day-Old Pastry',
          'On-Site Coffee Roasting & Scratch Bakery Favorites',
          'Roasted Here. Fermented Slowly. Served Warm.',
          'Visit Hearth & Crumb on South Congress',
        ],
        imageAltText: [
          'Baristas pouring ceramic pour-overs at Hearth & Crumb walnut espresso bar in Austin',
          'Freshly baked sourdough croissants and country loaves in glass pastry case',
          'In-house coffee roaster behind brick counter at Hearth & Crumb Roastery',
        ],
      },
      qualityReview: {
        persuasiveness:
          'Uses concrete sensory language ("brown-butter croissants", "walnut bar", "deck oven") that evokes immediate appetite and warmth.',
        customerNeedsAlignment:
          'Contrasts directly with bitter chain coffee and stale pastries while highlighting comfortable SoCo seating.',
        conversionPotential:
          'Balances fast-pickup ordering with high-retention whole-bean subscriptions and the free-coffee-per-bag hook.',
        seoImprovements:
          'Targets South Congress (SoCo), Austin TX, specialty coffee, and sourdough bakery cleanly in H1 and metadata.',
        missingInformation:
          'Verify exact opening/closing hours, oat/almond milk upcharge policy, vegan/GF pastry availability, and exact customer parking lot directions.',
      },
    },
  },
  {
    id: 'clinic',
    label: '03. Clinic & Healthcare',
    category: 'Clinic & Healthcare',
    imagePath: '/src/assets/images/test_case_clinic_1796055384284.jpg',
    imageAlt:
      'Calm sunlit reception lounge of Serene Dental Care in Seattle featuring warm oak paneling, slate reception desk, and indoor plants',
    toneSummary: 'Professional, trustworthy, reassuring, informative, and empathetic',
    adaptationNotes:
      'Prioritizes patient comfort, transparent pricing/insurance clarity, and gentle step-by-step explanations—strictly avoiding guaranteed clinical outcomes.',
    input: {
      businessName: 'Serene Dental Care',
      businessType: 'Clinic & Healthcare',
      locationAndServiceArea: 'Ballard, Seattle, WA (serving Ballard, Fremont & Queen Anne)',
      targetAudience:
        'Seattle families, working adults, and anxious dental patients seeking gentle, transparent preventive and restorative care',
      mainProductsOrServices:
        'Gentle Preventive Cleanings & Digital Exams, Tooth-Colored Fillings & Same-Day Crowns, Pediatric & Family Dental Care',
      uniqueSellingProposition:
        'Anxiety-aware appointments with unhurried 60-minute visits, digital low-radiation imaging, and clear upfront cost estimates before treatment.',
      customerProblems:
        'Dental anxiety, feeling judged for overdue visits, surprise insurance bills, and rushed 10-minute appointments.',
      experienceAndExpertise:
        'Led by Dr. Maya Lin, DDS (University of Washington School of Dentistry), 14 years practicing gentle family & restorative dentistry.',
      brandPersonality: 'Calm, respectful, transparent, reassuring, attentive',
      preferredWritingTone: 'Warm, clinical-clear, reassuring, non-judgmental',
      mainCustomerAction: 'Request a New-Patient Visit or Call the Front Desk',
      contactInfo: '(206) 555-0174 · care@serenedentalballard.com · 5412 Ballard Ave NW, Seattle, WA',
      websiteOrSocialLinks: 'serenedentalballard.com',
      specialOffers: 'Complimentary insurance benefit verification prior to your first appointment.',
      testimonialsOrReviews:
        '"I avoided the dentist for six years out of sheer anxiety. Dr. Lin walked me through every step with zero judgment and zero pain." — Marcus T., Ballard',
      competitorsOrInspirations: 'One Medical, calm modern family medical practices',
    },
    output: {
      businessProfile: {
        businessName: 'Serene Dental Care',
        industry: 'Clinic & Healthcare',
        location: 'Ballard, Seattle, WA',
        targetAudience:
          'Seattle families, adults, and dental-anxious patients seeking gentle, transparent preventive care',
        brandVoice: 'Professional, empathetic, reassuring, and plain-spoken',
        uniqueValueProposition:
          'Unhurried 60-minute appointments, judgment-free guidance, and upfront cost clarity before any procedure.',
        primaryConversionGoal: 'Schedule a New-Patient Exam & Cleaning',
      },
      homepageCopy: {
        hero: {
          headline: 'Gentle, Transparent Family Dentistry in Ballard—Built Around Your Comfort',
          subheadline:
            'Unhurried 60-minute visits, calm modern treatment rooms, and clear upfront pricing with zero judgment—whether it has been six months or six years.',
          valueProposition:
            'Led by Dr. Maya Lin, DDS, our Seattle practice takes the stress and financial guesswork out of preventive and restorative dental care.',
          primaryCta: 'Request Your New-Patient Visit',
          secondaryCta: 'Verify Your Insurance Coverage',
        },
        problemSolution: {
          headline: 'If Dental Visits Make You Nervous—Or Leave You Guessing About Costs—You’re Not Alone',
          bodyCopy:
            'Many patients put off routine care because they worry about lectures over missed cleanings, rushed procedures, or confusing billing surprises weeks later.\n\nAt Serene Dental Care, you are always in control of the pace. We explain every digital scan clearly on screen, check your insurance benefits before you sit down, and pause whenever you need a break.',
        },
        servicesOverview: [
          {
            serviceName: 'Gentle Preventive Cleanings & Digital Exams',
            shortDescription:
              'Thorough cleanings with warmed water, low-radiation digital X-rays, and unhurried oral health checkups.',
            customerBenefit:
              'Spot small changes early and protect long-term gum and tooth comfort without harsh scraping.',
            cta: 'Schedule Preventive Exam',
          },
          {
            serviceName: 'Tooth-Colored Fillings & Same-Day Crowns',
            shortDescription:
              'Natural-shade composite restorations and precision digital crowns crafted without messy putty impressions.',
            customerBenefit:
              'Restore strength and comfort to worn or cracked teeth in fewer visits with natural-looking results.',
            cta: 'Learn About Restorations',
          },
          {
            serviceName: 'Pediatric & Family Dental Care',
            shortDescription:
              'Patience-first cleanings, sealants, and cavity prevention designed for kids, teens, and parents together.',
            customerBenefit:
              'Help children build positive lifelong dental habits with back-to-back family scheduling.',
            cta: 'Book Family Appointments',
          },
        ],
        whyChooseUs: {
          headline: 'Care That Respects Your Comfort, Time, and Budget',
          supportingContent:
            'From sound-softened treatment rooms to transparent treatment plans, every detail at Serene Dental Care is designed to put patients at ease.',
          keyDifferentiators: [
            '14 years of gentle clinical experience led by UW graduate Dr. Maya Lin, DDS',
            'Judgment-free philosophy welcoming patients who have delayed care',
            'Written cost and insurance breakdowns provided before any treatment begins',
            'Digital optical scanning—no goopy traditional impression trays',
          ],
        },
        aboutUs: {
          headline: 'A Calm Ballard Practice Focused on Long-Term Trust',
          bodyCopy:
            'Dr. Maya Lin founded Serene Dental Care in Ballard after seeing how often anxiety and opaque billing keep neighbors from getting simple preventive care. Over 14 years of practice, our team has built an unhurried clinic culture where questions are welcomed, options are explained in plain English, and conservative dentistry always comes first.',
        },
        trustSection: {
          headline: 'Reassuring Care Trusted by Ballard, Fremont, and Queen Anne Families',
          supportingContent:
            '"I avoided the dentist for six years out of sheer anxiety. Dr. Lin walked me through every step with zero judgment and zero pain." — Marcus T., Ballard',
          suggestedTrustElements: [
            'Dr. Maya Lin, DDS — University of Washington School of Dentistry',
            '14 years clinical experience in family & restorative care',
            'Complimentary pre-visit insurance benefit check',
            '[Insert Verified Patient Review Rating & ADA/WSDA Membership Badges]',
          ],
        },
        finalCta: {
          headline: 'Take the First Calm Step Toward Comfortable Dental Care',
          supportingText:
            'Tell us if you feel nervous when booking—we will reserve extra time, check your insurance benefits in advance, and move at your pace.',
          ctaButton: 'Request a Gentle First Visit',
        },
      },
      servicePages: [
        {
          serviceTitle: 'Gentle Preventive Cleanings & Digital Exams',
          attentionHeadline: 'Thorough Preventive Care With Zero Lectures and Zero Rush',
          briefIntroduction:
            'Routine exams, gentle ultrasonic cleanings, and low-dose digital imaging designed to keep small issues from becoming painful emergencies.',
          customerProblemOrNeed:
            'Skipping cleanings out of fear of discomfort or scolding often leads to avoidable sensitivity and higher repair costs later.',
          serviceExplanation:
            'Our hygienists use warmed water irrigation, topical numbing gel when needed, and clear intraoral photos so you see exactly what we see.',
          keyBenefits: [
            'Comfortable cleanings tailored around sensitive gums or cold sensitivity',
            'Clear visual walkthrough of your oral health with zero pressure',
            'Early detection that supports simpler, more affordable care',
          ],
          whatToExpect: [
            '60-minute unhurried first appointment including medical history and comfort preferences',
            'Low-radiation digital X-rays and gentle gum health screening',
            'Written preventive plan and transparent next-step options',
          ],
          whyRightChoice:
            'We pair clinical precision with genuine empathy—supporting patients whether it has been 6 months or a decade.',
          faqs: [
            {
              question: 'What if I have not been to a dentist in several years?',
              answer:
                'You are completely welcome here. We focus on moving forward comfortably with zero judgment or lectures.',
            },
            {
              question: 'Can you use numbing gel during cleanings?',
              answer:
                'Yes—topical numbing gel and warmed water are available at every cleaning upon request.',
            },
          ],
          cta: 'Book Your Gentle Cleaning',
        },
        {
          serviceTitle: 'Tooth-Colored Fillings & Same-Day Crowns',
          attentionHeadline: 'Restore Cracked or Decayed Teeth Comfortably Without Messy Molds',
          briefIntroduction:
            'Conservative, BPA-free composite fillings and digital-scan ceramic crowns designed to blend naturally with your smile.',
          customerProblemOrNeed:
            'Traditional crowns often require uncomfortable putty trays, temporary caps that fall off, and multiple weeks of waiting.',
          serviceExplanation:
            'We capture a quick 3D optical scan of your tooth, explain your material choices clearly, and numb the area gently before restoring the tooth.',
          keyBenefits: [
            'Natural tooth-matched shading for seamless appearance',
            'Digital 3D scanning eliminates gag-inducing impression putty',
            'Conservative preparation preserves as much healthy natural tooth as possible',
          ],
          whatToExpect: [
            'Clear side-by-side explanation of scan images and written fee estimate',
            'Gentle local anesthesia with comfort check-ins throughout',
            'Bite calibration check so chewing feels natural right away',
          ],
          whyRightChoice:
            'Dr. Lin prioritizes conservative, durable restorations and never recommends treatment you do not clearly understand.',
          faqs: [
            {
              question: 'Will my insurance cover tooth-colored fillings or crowns?',
              answer:
                'Most PPO plans contribute toward restorative care; our team verifies your exact out-of-pocket estimate before scheduling.',
            },
          ],
          cta: 'Schedule a Restorative Consult',
        },
        {
          serviceTitle: 'Pediatric & Family Dental Care',
          attentionHeadline: 'Help Your Kids Grow Up Feeling Relaxed at the Dentist',
          briefIntroduction:
            'Friendly, age-paced checkups, gentle cleanings, and protective sealants for toddlers, school-age kids, and teens.',
          customerProblemOrNeed:
            'Rushed pediatric visits can create lifelong dental fear—and juggling separate clinics wastes parents’ afternoons.',
          serviceExplanation:
            'We introduce instruments at your child’s curiosity level ("tell-show-do"), celebrate cooperation, and book family members back-to-back.',
          keyBenefits: [
            'Positive, calm early experiences that prevent adult dental anxiety',
            'Convenient family block scheduling on Ballard Ave NW',
            'Clear preventive guidance parents can actually use at home',
          ],
          whatToExpect: [
            'Warm introduction and kid-friendly explanation of every step',
            'Gentle brushing, exam, and optional fluoride or sealant discussion',
            'Parent summary with simple cavity-prevention tips',
          ],
          whyRightChoice:
            'Our whole-family model means your children see calm care alongside parents they trust.',
          faqs: [
            {
              question: 'At what age should my child have their first visit?',
              answer:
                'The American Academy of Pediatric Dentistry recommends a first gentle check by age one or within six months of the first tooth.',
            },
          ],
          cta: 'Book Family Checkups',
        },
      ],
      ctaLibrary: {
        primaryCtas: [
          'Request Your New-Patient Visit',
          'Verify Your Insurance Benefits',
          'Book a Gentle Cleaning',
          'Call (206) 555-0174',
          'Schedule Family Appointments',
        ],
        secondaryCtas: [
          'Meet Dr. Maya Lin, DDS',
          'Read Our Comfort Options',
          'View Accepted Insurance Plans',
          'Ask a Billing Question',
          'Download New-Patient Forms',
        ],
        ctaHeadlines: [
          'Gentle Dentistry With Clear Answers From Day One',
          'Ready for an Unhurried Dental Visit in Ballard?',
          'Tell Us Your Comfort Preferences Before You Arrive',
        ],
        ctaSupportingText: [
          'We verify your dental insurance benefits in advance—at no cost—so you know your coverage before sitting in the chair.',
          'Prefer to talk first? Call (206) 555-0174 and our front desk will answer questions with zero pressure.',
          'Located on Ballard Ave NW with easy ground-floor access.',
        ],
      },
      faqSection: [
        {
          question: 'Which dental insurance plans do you accept?',
          answer:
            'We work with most major PPO dental plans and provide a complimentary benefit check before your visit. Please call (206) 555-0174 with your plan details—[Insert Specific In-Network Carrier List].',
        },
        {
          question: 'How long is a typical new-patient appointment?',
          answer:
            'We reserve a full 60 minutes for new patients so there is ample time for digital imaging, a gentle cleaning, and unhurried conversation with Dr. Lin.',
        },
        {
          question: 'What comfort options do you offer for anxious patients?',
          answer:
            'You can request topical numbing gel, warmed water during cleanings, noise-canceling headphones, breaks via hand signal, and extra time on your chart.',
        },
        {
          question: 'Do you offer payment plans if I don’t have dental insurance?',
          answer:
            'We provide clear upfront fee schedules prior to care; ask our front desk about [Insert Membership Plan or Financing Options] for uninsured patients.',
        },
        {
          question: 'Do you handle same-day dental emergencies in Ballard?',
          answer:
            'We reserve daily slots when possible for urgent toothaches or broken fillings—call (206) 555-0174 early in the day for fastest availability.',
        },
        {
          question: 'What is your cancellation policy?',
          answer:
            'Please let us know at least [Insert Notice Window, e.g., 48 business hours] ahead if you need to move your visit so we can offer the spot to another patient.',
        },
      ],
      seoPackage: {
        seoTitle: 'Serene Dental Care | Gentle Family Dentist in Ballard, Seattle',
        metaDescription:
          'Anxiety-aware preventive, restorative, and family dentistry in Ballard, Seattle. Unhurried 60-minute visits and upfront pricing with Dr. Maya Lin, DDS.',
        primaryKeyword: 'gentle family dentist Ballard Seattle',
        secondaryKeywords: [
          'anxiety friendly dentist Seattle WA',
          'preventive dental cleaning Ballard',
          'same day dental crowns Seattle',
          'pediatric dentist Ballard Ave',
        ],
        urlSlug: '/ballard-seattle-family-dentist',
        h1: 'Gentle, Transparent Family Dentistry in Ballard—Built Around Your Comfort',
        suggestedH2s: [
          'If Dental Visits Make You Nervous—Or Leave You Guessing About Costs—You’re Not Alone',
          'Preventive, Restorative, and Pediatric Care Under One Roof',
          'Care That Respects Your Comfort, Time, and Budget',
          'Frequently Asked Questions for New Patients',
        ],
        imageAltText: [
          'Warm oak reception desk and calm sunlit waiting lounge at Serene Dental Care in Ballard, Seattle',
          'Friendly dental front-desk coordinator welcoming a patient in modern green-filled clinic',
          'Private sunlit family dental treatment consultation area at Serene Dental Care',
        ],
      },
      qualityReview: {
        persuasiveness:
          'Builds psychological safety first by validating dental anxiety and billing uncertainty before inviting the patient to book.',
        customerNeedsAlignment:
          'Emphasizes 60-minute visits, no lectures, and pre-visit insurance checks—all core pain points from the input.',
        conversionPotential:
          'Lowers first-step friction by offering complimentary benefit verification alongside direct booking.',
        seoImprovements:
          'Strong local healthcare intent targeting Ballard, Fremont, Queen Anne, and Seattle without guaranteed medical claims.',
        missingInformation:
          'Confirm exact in-network PPO insurance carriers, uninsured membership/payment plan options, and cancellation notice window.',
      },
    },
  },
  {
    id: 'agency',
    label: '04. Digital Agency',
    category: 'Digital Agency',
    imagePath: '/src/assets/images/test_case_agency_1796055385168.jpg',
    imageAlt:
      'Strategy team collaborating around a solid ash conference table in Northbound Local Growth sunlit brick-and-glass studio in Denver',
    toneSummary: 'Modern, confident, strategic, professional, and ROI-grounded',
    adaptationNotes:
      'Eliminates vague agency buzzwords in favor of local pipeline mechanics, booked-call conversion systems, and transparent reporting.',
    input: {
      businessName: 'Northbound Local Growth',
      businessType: 'Digital Agency',
      locationAndServiceArea: 'LoDo, Denver, CO (serving Front Range & multi-location service brands)',
      targetAudience:
        'Owners of established local service businesses, clinics, and regional home-service companies ($1M–$15M revenue) tired of wasted ad spend',
      mainProductsOrServices:
        'Local SEO & Google Business Profile Growth, Conversion-Focused Website Redesigns, Google Ads & Lead Tracking Pipelines',
      uniqueSellingProposition:
        'Revenue-tracked local marketing where every dollar ties directly to qualified phone calls and booked jobs—with zero long-term lock-in contracts.',
      customerProblems:
        'Agencies reporting vanity clicks and impressions while the phone isn’t ringing, outdated slow websites, and opaque retainers.',
      experienceAndExpertise:
        '8 years managing Front Range local search and paid acquisition; senior strategists work directly on client accounts.',
      brandPersonality: 'Sharp, transparent, practical, analytical, accountable',
      preferredWritingTone: 'Modern, direct, strategic, confident without hype',
      mainCustomerAction: 'Book a 20-Minute Local Growth Audit',
      contactInfo: '(303) 555-0136 · hello@northbounddenver.com · 1644 Wazee St, Denver, CO',
      websiteOrSocialLinks: 'linkedin.com/company/northbound-local-growth',
      specialOffers: 'Free 12-point local search & landing page teardown video before your discovery call.',
      testimonialsOrReviews:
        '"Northbound rebuilt our service pages and cleaned up our Google Ads. Within one quarter we cut cost-per-booked-job by 38%." — Claire H., Front Range HVAC',
      competitorsOrInspirations: 'WebFX, KlientBoost, sharp B2B revenue consultancies',
    },
    output: {
      businessProfile: {
        businessName: 'Northbound Local Growth',
        industry: 'Digital Agency',
        location: 'LoDo, Denver, CO',
        targetAudience:
          'Established local service businesses, clinics, and home-service operators ($1M–$15M) seeking predictable booked leads',
        brandVoice: 'Modern, strategic, direct, and accountable',
        uniqueValueProposition:
          'Call- and job-tracked local search, conversion websites, and Google Ads with senior strategists and zero lock-in contracts.',
        primaryConversionGoal: 'Book a 20-Minute Local Growth Audit',
      },
      homepageCopy: {
        hero: {
          headline: 'Turn Local Search Into Booked Jobs—Not Vanity Click Reports',
          subheadline:
            'A Denver digital growth team building high-converting websites, local SEO systems, and Google Ads pipelines for Front Range service businesses.',
          valueProposition:
            'Know exactly which campaigns generate qualified calls and booked revenue—backed by senior strategists and month-to-month accountability.',
          primaryCta: 'Request Your Free Growth Audit',
          secondaryCta: 'See How Our Pipeline Works',
        },
        problemSolution: {
          headline: 'Pretty Monthly PDFs Don’t Keep Your Technicians or Providers Booked',
          bodyCopy:
            'If you have ever paid an agency for "brand awareness" while your ad budget leaked on irrelevant clicks and an outdated website failed to convert mobile visitors, you know the frustration.\n\nNorthbound Local Growth connects every channel—from Google Business Profile rankings to high-speed service pages and call tracking—straight to booked calendar revenue so nothing hides behind vague metrics.',
        },
        servicesOverview: [
          {
            serviceName: 'Local SEO & Google Business Profile Growth',
            shortDescription:
              'City-targeted service pages, review velocity systems, and Google Map Pack optimization built for regional search intent.',
            customerBenefit:
              'Capture high-intent local buyers actively searching in Denver and Front Range suburbs before they call a competitor.',
            cta: 'Explore Local SEO',
          },
          {
            serviceName: 'Conversion-Focused Website Redesigns',
            shortDescription:
              'Fast, mobile-first service websites engineered around clear trust proof, local copywriting, and friction-free quote forms.',
            customerBenefit:
              'Convert more of the traffic you already get into qualified phone calls and form submissions.',
            cta: 'See Website Approach',
          },
          {
            serviceName: 'Google Ads & Lead Tracking Pipelines',
            shortDescription:
              'Tightly filtered local search campaigns paired with call recording, CRM attribution, and weekly negative-keyword pruning.',
            customerBenefit:
              'Stop paying for DIY shoppers or out-of-area clicks and lower your cost per booked job.',
            cta: 'Audit Your Ad Spend',
          },
        ],
        whyChooseUs: {
          headline: 'Accountable Senior Execution Without Agency Fluff',
          supportingContent:
            'You never get handed off to a junior coordinator after signing. Every engagement is led directly by senior strategists focused on real pipeline math.',
          keyDifferentiators: [
            '8 years specializing exclusively in local service, clinic, and regional multi-location growth',
            'Full call- and form-level attribution tied to actual booked jobs—not raw impressions',
            'No 12-month lock-in retainers; we earn renewal every 30 days',
            'Copy, design, and paid media unified under one Denver roof for consistent conversion',
          ],
        },
        aboutUs: {
          headline: 'Built in LoDo for Businesses That Run on Real Customers',
          bodyCopy:
            'Northbound Local Growth started in Denver after watching too many solid local companies burn cash on bloated retainers and generic website templates. Over the past eight years, our team has stayed deliberately senior and focused: we partner with operators who care about booked jobs, clear numbers, and straight answers.',
        },
        trustSection: {
          headline: 'Proven Across Front Range Service & Healthcare Brands',
          supportingContent:
            '"Northbound rebuilt our service pages and cleaned up our Google Ads. Within one quarter we cut cost-per-booked-job by 38%." — Claire H., Front Range HVAC',
          suggestedTrustElements: [
            '8 years focused on Denver & Front Range local growth',
            '38% reduction in cost-per-booked-job for Front Range HVAC (1 quarter)',
            'Live call-tracking & CRM attribution dashboard included',
            '[Insert Additional Verified Case Studies & Client Logos]',
          ],
        },
        finalCta: {
          headline: 'See Where Your Website and Ads Are Leaving Booked Jobs on the Table',
          supportingText:
            'Request a free 12-point local search and landing page video teardown—reviewed by a senior strategist before we ever hop on a call.',
          ctaButton: 'Get Your Free 12-Point Audit',
        },
      },
      servicePages: [
        {
          serviceTitle: 'Local SEO & Google Business Profile Growth',
          attentionHeadline: 'Rank Where Front Range Buyers Actually Click—Inside the Google Map Pack',
          briefIntroduction:
            'Structured local SEO built around neighborhood service intent, clean technical architecture, and consistent review growth.',
          customerProblemOrNeed:
            'If your business sits below the top three Map Pack results, competitors capture most urgent local calls before prospects ever scroll.',
          serviceExplanation:
            'We optimize your Google Business Profile categories, build dedicated city and service-line pages, clean up directory citations, and install simple review request workflows.',
          keyBenefits: [
            'Higher visibility for ready-to-buy "near me" and city-specific searches',
            'Compounding organic lead flow that reduces reliance on rising ad bids',
            'Clear monthly reporting showing calls and direction requests—not just keyword positions',
          ],
          whatToExpect: [
            'Full Map Pack, citation, and competitor gap audit in Week 1',
            'Priority service-area page copywriting and on-page schema rollout',
            'Monthly strategy call reviewing ranked cities and organic call volume',
          ],
          whyRightChoice:
            'We write and structure local pages for real human buyers first, avoiding thin doorway pages that hurt long-term trust.',
          faqs: [
            {
              question: 'How soon does local SEO typically produce measurable calls?',
              answer:
                'Google Business Profile fixes often lift visibility within 4–8 weeks, while full service-page authority compounds over 3–6 months.',
            },
          ],
          cta: 'Request a Local SEO Audit',
        },
        {
          serviceTitle: 'Conversion-Focused Website Redesigns',
          attentionHeadline: 'Turn Mobile Visitors Into Booked Appointments Instead of Bounces',
          briefIntroduction:
            'Custom local business websites written and engineered from the ground up to answer buyer objections and drive immediate action.',
          customerProblemOrNeed:
            'Slow, template-heavy websites bury phone numbers, sound identical to competitors, and waste paid clicks.',
          serviceExplanation:
            'We lead with clear conversion copywriting, clean mobile tap-to-call architecture, fast load speeds, and dedicated service pages built for both visitors and search engines.',
          keyBenefits: [
            'Higher percentage of visitors calling or requesting quotes from the same traffic',
            'Clear, persuasive copywritten pages included—never "lorem ipsum" handoffs',
            'Fast Core Web Vitals performance built for mobile shoppers on the go',
          ],
          whatToExpect: [
            'Customer messaging workshop and sitemap blueprint',
            'Full conversion copywriting and interactive wireframe review',
            'Launch with analytics, call tracking, and form-submission verification',
          ],
          whyRightChoice:
            'Design and conversion copy are built together by senior strategists, so visual polish never gets in the way of clarity.',
          faqs: [
            {
              question: 'How long does a full website redesign take?',
              answer:
                'Most local business sites move from kickoff to launch in [Insert Timeline, e.g., 5 to 7 weeks], including copywriting.',
            },
          ],
          cta: 'Plan Your Website Redesign',
        },
        {
          serviceTitle: 'Google Ads & Lead Tracking Pipelines',
          attentionHeadline: 'Stop Paying for Bad Clicks and Track Every Dollar to Booked Revenue',
          briefIntroduction:
            'Laser-focused local search advertising backed by real-time call tracking and disciplined negative-keyword management.',
          customerProblemOrNeed:
            'Automated ad settings routinely burn budgets on broad informational queries, job seekers, or cities you do not serve.',
          serviceExplanation:
            'We segment campaigns by high-margin services, pair ads with matched landing pages, and review call recordings weekly to tune bid quality.',
          keyBenefits: [
            'Immediate lead flow targeted strictly to profitable zip codes',
            'Transparent cost-per-qualified-lead tracking inside your dashboard',
            'Zero ad account hostage-taking—you always own your Google Ads account',
          ],
          whatToExpect: [
            'Wasted-spend audit of any existing Google Ads history',
            'Dedicated conversion landing pages and call-tracking setup',
            'Bi-weekly bid optimization and transparent monthly ROI review',
          ],
          whyRightChoice:
            'As demonstrated by cutting Front Range HVAC’s cost-per-booked-job by 38% in one quarter, we optimize for jobs won—not click volume.',
          faqs: [
            {
              question: 'Do I keep ownership of my ad account and website?',
              answer:
                'Always. You maintain 100% administrative ownership of your Google Ads account, Analytics, and domain from day one.',
            },
          ],
          cta: 'Audit Your Google Ads Account',
        },
      ],
      ctaLibrary: {
        primaryCtas: [
          'Request Your Free Growth Audit',
          'Get Your 12-Point Video Teardown',
          'Book a 20-Minute Strategy Call',
          'Audit Your Google Ads Spend',
          'Plan Your Website Redesign',
        ],
        secondaryCtas: [
          'See How Our Pipeline Works',
          'Read Front Range Case Studies',
          'Explore Local SEO Services',
          'Review Our No-Lock-In Terms',
          'Ask a Strategist a Question',
        ],
        ctaHeadlines: [
          'Ready for Marketing You Can Measure in Booked Jobs?',
          'Claim Your Free 12-Point Local Growth Video Audit',
          'Senior Strategists. Clear Attribution. Zero Lock-In.',
        ],
        ctaSupportingText: [
          'Send your URL and we’ll record a custom 12-point teardown of your rankings, landing page copy, and ad leaks before we meet.',
          'No 12-month contracts and no junior handoffs—work directly with our LoDo Denver strategy team.',
          'Serving Denver, Boulder, Colorado Springs, and Front Range local service leaders.',
        ],
      },
      faqSection: [
        {
          question: 'Do you require long-term 12-month contracts?',
          answer:
            'No. We work on straightforward month-to-month agreements after an initial [Insert Onboarding Window, e.g., 60-day] build phase so our results keep us accountable.',
        },
        {
          question: 'What industries do you work with best?',
          answer:
            'We specialize in established local service businesses ($1M–$15M), including HVAC, plumbing, dental and medical clinics, legal practices, and multi-location regional brands.',
        },
        {
          question: 'What is included in the free 12-point growth audit?',
          answer:
            'A senior strategist records a 10-minute video reviewing your Google Map Pack visibility, mobile website conversion gaps, and top ad-spend leaks—with actionable fixes you keep either way.',
        },
        {
          question: 'What are typical monthly retainer and project budgets?',
          answer:
            'Growth retainers start at [Insert Retainer Range] depending on market competition and channel scope; website builds are scoped at fixed milestones.',
        },
        {
          question: 'Who owns my website and ad accounts if we stop working together?',
          answer:
            'You retain 100% ownership of your domain, website codebase, Google Business Profile, Analytics, and Google Ads accounts at all times.',
        },
      ],
      seoPackage: {
        seoTitle: 'Northbound Local Growth | Denver Local SEO & Conversion Web Agency',
        metaDescription:
          'Denver digital agency helping local service businesses turn search and ads into booked jobs. Local SEO, conversion websites, and Google Ads with zero lock-in.',
        primaryKeyword: 'local SEO and conversion agency Denver CO',
        secondaryKeywords: [
          'Denver Google Ads agency for service businesses',
          'conversion focused website redesign Denver',
          'Front Range local marketing agency',
          'call tracked digital marketing Colorado',
        ],
        urlSlug: '/denver-local-seo-conversion-agency',
        h1: 'Turn Local Search Into Booked Jobs—Not Vanity Click Reports',
        suggestedH2s: [
          'Pretty Monthly PDFs Don’t Keep Your Technicians or Providers Booked',
          'Local SEO, Conversion Websites, and Paid Search Built as One System',
          'Accountable Senior Execution Without Agency Fluff',
          'Frequently Asked Questions About Working With Northbound',
        ],
        imageAltText: [
          'Senior strategists reviewing local growth campaign boards at Northbound studio in LoDo Denver',
          'Collaborative marketing planning session around ash conference table in Denver brick loft',
          'Editorial campaign architecture boards inside Northbound Local Growth agency',
        ],
      },
      qualityReview: {
        persuasiveness:
          'Speaks the exact language of $1M–$15M business owners ("booked jobs", "cost-per-booked-job", "zero lock-in") and eliminates hollow marketing clichés.',
        customerNeedsAlignment:
          'Directly counters wasted ad spend, junior account handoffs, and vanity reporting.',
        conversionPotential:
          'The free 12-point video teardown creates high-value, low-commitment lead capture before a sales call.',
        seoImprovements:
          'Targets Denver, LoDo, and Front Range commercial search terms cleanly across H1, H2s, and metadata.',
        missingInformation:
          'Confirm exact retainer starting ranges, initial onboarding window length, and additional client case studies if available.',
      },
    },
  },
];

export const ADDITIONAL_INDUSTRY_PRESETS: Array<{ label: string; input: BusinessInput }> = [
  {
    label: 'Gym & Fitness Studio — Ironwood Strength & Conditioning',
    input: {
      businessName: 'Ironwood Strength & Conditioning',
      businessType: 'Gym & Fitness Studio',
      locationAndServiceArea: 'West Loop, Chicago, IL',
      targetAudience:
        'Busy professionals aged 25–50 who want structured strength coaching without intimidating mega-gym crowds or random bootcamp workouts',
      mainProductsOrServices:
        'Small-Group Strength Coaching (max 8 per coach), 1-on-1 Personal Training, 6-Week Beginner Foundations Program',
      uniqueSellingProposition:
        'Progressive barbell and kettlebell programming capped at 8 members per session with individualized form coaching.',
      customerProblems:
        'Joint soreness from unstructured high-rep classes, crowded equipment waits, and falling off routines after two weeks.',
      experienceAndExpertise:
        'CSCS-certified coaching staff with 10+ years training everyday athletes and desk workers.',
      brandPersonality: 'Encouraging, disciplined, grounded, supportive',
      preferredWritingTone: 'Motivational, energetic, supportive, plain-spoken',
      mainCustomerAction: 'Book a Free 1-on-1 Intro Session & Movement Screen',
      contactInfo: '(312) 555-0181 · team@ironwoodchicago.com · 824 W Fulton Market, Chicago, IL',
      websiteOrSocialLinks: 'instagram.com/ironwoodwestloop',
      specialOffers: '21-Day Trial Membership including two 1-on-1 onboarding sessions.',
      testimonialsOrReviews:
        '"Six months in, my lower back pain from desk work is gone and I actually look forward to 7 AM sessions." — Priya K., West Loop',
      competitorsOrInspirations: 'Equinox coaching clarity, neighborhood strength clubs',
    },
  },
  {
    label: 'Local Service Provider — Cedarline Plumbing & Heating',
    input: {
      businessName: 'Cedarline Plumbing & Heating',
      businessType: 'Local Service Provider',
      locationAndServiceArea: 'Raleigh, Cary & Chapel Hill, NC',
      targetAudience:
        'Triangle-area homeowners needing fast, trustworthy repairs, water heater replacements, and clear upfront pricing',
      mainProductsOrServices:
        'Same-Day Leak & Pipe Repair, Tankless Water Heater Installation, Annual Drain & Sump Preventive Checkups',
      uniqueSellingProposition:
        'Flat-rate upfront pricing before work begins, 2-hour arrival windows with text alerts, and shoe-cover clean-up guarantee.',
      customerProblems:
        'Waiting all day for a technician who never calls, surprise hourly repair bills, and messy work sites.',
      experienceAndExpertise:
        'Licensed master plumbers serving Wake County for 16 years; family-owned and insured.',
      brandPersonality: 'Dependable, straightforward, respectful, practical',
      preferredWritingTone: 'Reliable, practical, approachable, reassuring',
      mainCustomerAction: 'Book Same-Day Service or Request an Upfront Estimate',
      contactInfo: '(919) 555-0165 · dispatch@cedarlineplumbing.com · Raleigh, NC',
      websiteOrSocialLinks: 'cedarlineplumbing.com',
      specialOffers: '$50 off any tankless water heater installation booked this month.',
      testimonialsOrReviews:
        '"They texted 20 minutes ahead, showed me the flat price on a tablet before touching a pipe, and left the utility closet spotless." — Greg W., Cary',
      competitorsOrInspirations: 'Modern, clean home-service operators',
    },
  },
  {
    label: 'Retail Store — Alder & Loom Home Goods',
    input: {
      businessName: 'Alder & Loom Home Goods',
      businessType: 'Retail Store',
      locationAndServiceArea: 'Burlington, VT (in-store & regional shipping)',
      targetAudience:
        'Homeowners and gift buyers seeking durable natural-fiber linens, handmade ceramics, and heirloom kitchenware',
      mainProductsOrServices:
        'European Linen Bedding & Tableware, Vermont-Made Stoneware Ceramics, Custom Gift Registry & Home Styling Consults',
      uniqueSellingProposition:
        'Curated natural materials crafted by independent makers—tested in-house for everyday durability, not disposable fast-decor.',
      customerProblems:
        'Cheap online home goods that pill or chip within months, and impersonal big-box aisles.',
      experienceAndExpertise:
        '7 years partnering with 45+ New England potters, weavers, and woodworkers.',
      brandPersonality: 'Tactile, warm, curated, unhurried, honest',
      preferredWritingTone: 'Warm, sensory, helpful, inviting',
      mainCustomerAction: 'Visit Our Church Street Shop or Shop Curated Collections Online',
      contactInfo: '(802) 555-0129 · hello@alderandloomvt.com · 112 Church St, Burlington, VT',
      websiteOrSocialLinks: 'instagram.com/alderandloomvt',
      specialOffers: 'Complimentary linen care kit and gift wrapping on orders over $120.',
      testimonialsOrReviews:
        '"Every dinner plate and linen napkin I’ve bought here still looks better three years later." — Nora B., Burlington',
      competitorsOrInspirations: 'Heath Ceramics, Schoolhouse',
    },
  },
  {
    label: 'Educational Institute — Harborline Coding & Data Academy',
    input: {
      businessName: 'Harborline Coding & Data Academy',
      businessType: 'Educational Institute',
      locationAndServiceArea: 'Boston, MA (Back Bay campus + live evening cohorts)',
      targetAudience:
        'Career-changers and working analysts looking for practical Python, SQL, and data visualization fluency without quitting their day jobs',
      mainProductsOrServices:
        '12-Week Evening Data Analytics Cohort, Weekend SQL & Excel Intensive, 1-on-1 Portfolio & Career Coaching',
      uniqueSellingProposition:
        'Small 14-student live cohorts taught by practicing data leads—building 3 real-world portfolio projects instead of passive video lectures.',
      customerProblems:
        'Unfinished self-paced MOOCs with zero feedback, and expensive full-time bootcamps that force students to leave work.',
      experienceAndExpertise:
        '6 years running live Boston evening cohorts with instructors from local healthcare and fintech teams.',
      brandPersonality: 'Clear, encouraging, structured, practical, student-centered',
      preferredWritingTone: 'Encouraging, clear, structured, credible',
      mainCustomerAction: 'Download the Syllabus or Attend a Free Info Session',
      contactInfo: '(617) 555-0153 · admissions@harborlineacademy.org · 280 Boylston St, Boston, MA',
      websiteOrSocialLinks: 'harborlineacademy.org',
      specialOffers: 'Early-enrollment tuition reduction of $350 when applying 3 weeks before cohort start.',
      testimonialsOrReviews:
        '"Having a real instructor review my SQL queries every Thursday made the difference between quitting week three and landing my analyst role." — Daniel S., Boston',
      competitorsOrInspirations: 'Maven Analytics, General Assembly live workshops',
    },
  },
];
