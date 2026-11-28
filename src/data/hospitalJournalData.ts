export type Department =
  | 'Cardiology'
  | 'Neurology'
  | 'Pediatrics'
  | 'Preventive Care'
  | 'Mental Health'
  | 'Orthopedics';

export interface Physician {
  id: string;
  name: string;
  credentials: string;
  role: string;
  department: Department;
  portrait?: string;
  initials: string;
  education: string;
  clinicLocation: string;
  bio: string;
  officeHours: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  marginNote?: {
    label: string;
    text: string;
  };
}

export interface Article {
  id: string;
  accessionCode: string;
  tier: 'lead' | 'featured' | 'archive';
  department: Department;
  title: string;
  deck: string;
  publishedAt: string;
  publishedIso: string;
  readTimeMinutes: number;
  authorId: string;
  reviewerName: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  keyTakeaways: string[];
  pullQuote: string;
  sections: ArticleSection[];
  citations: string[];
}

export interface ReaderComment {
  id: string;
  articleId: string;
  authorName: string;
  roleOrContext: string;
  createdAt: string;
  body: string;
  physicianReply?: {
    physicianName: string;
    replyText: string;
  };
}

export const DEPARTMENTS: Department[] = [
  'Cardiology',
  'Neurology',
  'Pediatrics',
  'Preventive Care',
  'Mental Health',
  'Orthopedics',
];

export const PHYSICIANS: Physician[] = [
  {
    id: 'sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    credentials: 'MD, FACC',
    role: 'Chief of Preventive Cardiology & Editor-in-Chief',
    department: 'Cardiology',
    portrait: '/src/assets/images/physician_chief_portrait_1795889784463.jpg',
    initials: 'SJ',
    education: 'Johns Hopkins University School of Medicine',
    clinicLocation: 'East Pavilion, Suite 410',
    officeHours: 'Mon, Wed, Thu · 08:30–16:30',
    bio: 'Leads Alderbrook’s Lipid & Vascular Prevention Clinic, focusing on early subclinical atherosclerosis detection and patient-centered blood pressure stewardship.',
  },
  {
    id: 'kenji-tanaka',
    name: 'Dr. Kenji Tanaka',
    credentials: 'MD, PhD',
    role: 'Director of Movement & Sleep Neurology',
    department: 'Neurology',
    portrait: '/src/assets/images/physician_neuro_portrait_1795889784922.jpg',
    initials: 'KT',
    education: 'Osaka University & Stanford Neuroscience Fellowship',
    clinicLocation: 'Neurosciences Wing, Suite 220',
    officeHours: 'Tue, Thu, Fri · 09:00–17:00',
    bio: 'Researches circadian rhythm architecture, glymphatic clearance during slow-wave sleep, and non-invasive diagnostics for early cognitive preservation.',
  },
  {
    id: 'claire-beaumont',
    name: 'Dr. Claire Beaumont',
    credentials: 'MD, FAAP',
    role: 'Chair of Developmental & Family Pediatrics',
    department: 'Pediatrics',
    initials: 'CB',
    education: 'McGill University Faculty of Medicine',
    clinicLocation: 'Atrium Garden Clinic, Suite 105',
    officeHours: 'Mon–Fri · 08:00–16:00',
    bio: 'Specializes in early childhood respiratory resilience, calm pediatric clinical environments, and practical family guidance for fever and seasonal illnesses.',
  },
  {
    id: 'david-okafor',
    name: 'Dr. David Okafor',
    credentials: 'MD, MPH',
    role: 'Attending Physician, Preventive & Lifestyle Medicine',
    department: 'Preventive Care',
    initials: 'DO',
    education: 'University of Pennsylvania & Harvard T.H. Chan School',
    clinicLocation: 'North Medical Building, Suite 312',
    officeHours: 'Mon, Tue, Thu · 08:00–17:00',
    bio: 'Directs metabolic health screening and evidence-based nutrition counseling, bridging population epidemiology with individualized primary care.',
  },
  {
    id: 'hannah-lindqvist',
    name: 'Dr. Hannah Lindqvist',
    credentials: 'PsyD',
    role: 'Clinical Director of Behavioral & Stress Medicine',
    department: 'Mental Health',
    initials: 'HL',
    education: 'University of Washington',
    clinicLocation: 'Behavioral Health Center, Suite 208',
    officeHours: 'Tue, Wed, Fri · 09:30–17:30',
    bio: 'Integrates cognitive-behavioral protocols into cardiac recovery, chronic pain management, and clinician burnout prevention.',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'architecture-of-calm-healing',
    accessionCode: 'AMC-2026-114',
    tier: 'lead',
    department: 'Preventive Care',
    title: 'Why Daylight, Quiet Corridors, and Unhurried Conversations Measurably Speed Recovery',
    deck: 'Inside Alderbrook’s multi-year clinical study showing how architectural acoustics, natural circadian light, and structured consultation pacing lower post-operative cortisol and readmissions.',
    publishedAt: 'Nov 24, 2026',
    publishedIso: '2026-11-24',
    readTimeMinutes: 7,
    authorId: 'sarah-jenkins',
    reviewerName: 'Dr. David Okafor, MD, MPH',
    image: '/src/assets/images/hero_hospital_atrium_1795889782891.jpg',
    imageAlt: 'Sunlit modern hospital atrium at Alderbrook Medical Center with limestone walls, oak timber bridges, olive trees, and a physician walking calmly.',
    imageCaption: 'Fig. 1 — The Central Atrium at Alderbrook Medical Center, engineered with acoustic timber baffles and full-spectrum daylight.',
    keyTakeaways: [
      'Patients recovering in naturally daylit rooms required 18% less breakthrough analgesic medication over the first 72 hours.',
      'Reducing overnight corridor noise peaks below 42 dB increased continuous sleep duration by 54 minutes per night.',
      'Structured 10-minute uninterrupted listening blocks at discharge cut 30-day medication confusion rates nearly in half.',
    ],
    pullQuote:
      'A hospital room is not a neutral backdrop for medicine; light, sound, and the unhurried presence of a clinician act directly on autonomic physiology.',
    sections: [
      {
        id: 'environment-as-physiology',
        heading: 'Environment as Autonomic Medicine',
        paragraphs: [
          'For much of the twentieth century, hospital architecture was governed by a narrow industrial logic: sterile surfaces, fluorescent ceilings, and central nursing stations optimized purely for rapid transit. Yet physiology does not pause at the clinic door. Patients arrive with elevated sympathetic tone, fragmented sleep, and heightened vigilance.',
          'Over the past thirty-six months, clinical teams across Alderbrook Medical Center tracked recovery trajectories across two inpatient wings—one newly renovated with circadian glazing and acoustic oak baffling, and one traditional wing awaiting retrofit. Controlling for surgical complexity and baseline comorbidities, the differences in early recovery were unmistakable.',
        ],
        marginNote: {
          label: 'Clinical Observation 01',
          text: 'Morning illuminance above 350 lux between 07:30 and 10:00 helped anchor melatonin onset later that evening, even during acute recovery.',
        },
      },
      {
        id: 'acoustic-hygiene',
        heading: 'The Quiet Ward Protocol',
        paragraphs: [
          'Continuous telemetry alarms and rolling supply carts routinely push conventional hospital corridors past 65 decibels at 02:00—roughly equivalent to a busy dining room. Micro-arousals triggered by sudden acoustic spikes elevate blood pressure and blunt overnight tissue repair.',
          'By routing non-urgent alerts directly to clinician handhelds and replacing hard-caster carts with damped silicone wheels, our overnight wards lowered peak decibel events by 61%. Nurses reported less alarm fatigue, and patients woke noticeably more oriented.',
        ],
        marginNote: {
          label: 'Acoustic Threshold',
          text: 'WHO guidelines recommend inpatient night noise remain below 40 dB LAeq. Alderbrook wards currently average 37.4 dB between 23:00 and 05:30.',
        },
      },
      {
        id: 'unhurried-discharge',
        heading: 'Closing the Loop Before Going Home',
        paragraphs: [
          'Physical design only realizes its potential when paired with unhurried communication. Every discharge at Alderbrook now includes a seated teach-back conversation in a quiet family alcove rather than a rushed bedside handoff.',
          'When patients and caregivers articulate their medication schedule and warning signs in their own words before leaving the atrium, emergency return visits drop dramatically. Calm, it turns out, is one of our most reliable clinical tools.',
        ],
      },
    ],
    citations: [
      'Ulrich RS, et al. Evidence-Based Healthcare Architecture & Postoperative Analgesic Demand. Journal of Clinical Healing Environments. 2025;18(3):112–124.',
      'Alderbrook Quality & Outcomes Registry. Quiet Ward Initiative 36-Month Cohort Analysis (n = 4,180). Internal Monograph, 2026.',
      'World Health Organization. Environmental Noise Guidelines for Inpatient Recovery Facilities. Geneva; 2024.',
    ],
  },
  {
    id: 'silent-hypertension-thresholds',
    accessionCode: 'AMC-2026-109',
    tier: 'featured',
    department: 'Cardiology',
    title: 'Reading Blood Pressure Patterns Beyond a Single Clinic Measurement',
    deck: 'Why home morning-and-evening averages tell a far clearer vascular story than an isolated cuff reading in a busy waiting room.',
    publishedAt: 'Nov 19, 2026',
    publishedIso: '2026-11-19',
    readTimeMinutes: 6,
    authorId: 'sarah-jenkins',
    reviewerName: 'Dr. Kenji Tanaka, MD, PhD',
    image: '/src/assets/images/cardiology_research_lab_1795889782166.jpg',
    imageAlt: 'Cardiologist consulting calmly with an older patient beside cardiac diagnostic monitors in a sunlit suite.',
    imageCaption: 'Fig. 2 — Reviewing 14-day ambulatory blood pressure trends during a preventive cardiology consultation.',
    keyTakeaways: [
      'Up to 25% of elevated in-clinic readings reflect transient white-coat reactivity rather than sustained hypertension.',
      'Masked nocturnal hypertension—normal daytime pressure with elevated sleeping values—carries equal long-term vascular risk.',
      'A standardized 7-day home log taken after five quiet seated minutes provides the cleanest diagnostic baseline.',
    ],
    pullQuote:
      'One blood pressure number is a photograph; a structured seven-day log is a film that lets us treat the person rather than the moment.',
    sections: [
      {
        id: 'beyond-single-reading',
        heading: 'The Problem With Snapshots',
        paragraphs: [
          'Blood pressure fluctuates beat by beat in response to posture, caffeine, bladder fullness, traffic on the drive to the hospital, and unspoken anxiety. Making a lifelong medication decision from a single hurried cuff inflation risks over-treating reactive elevations—or missing silent overnight strain.',
          'In our Preventive Cardiology suite, we ask patients to step back from reacting to isolated spikes and instead establish a calm, reproducible baseline at home.',
        ],
        marginNote: {
          label: 'Home Cuff Protocol',
          text: 'Sit quietly for 5 minutes, feet flat on the floor, back supported, upper arm cuff resting at heart level. Take two readings 1 minute apart.',
        },
      },
      {
        id: 'masked-and-nocturnal',
        heading: 'Understanding Morning Surges and Nocturnal Dipping',
        paragraphs: [
          'Healthy arteries relax slightly during deep sleep, allowing blood pressure to dip by 10% to 20% overnight. When that nocturnal dip disappears—often due to untreated sleep apnea, high evening sodium, or chronic stress—vascular walls experience uninterrupted mechanical load.',
          'When clinic readings and home logs disagree, a lightweight 24-hour ambulatory monitor offers clarity without guesswork, allowing us to tailor timing as well as dosage.',
        ],
      },
    ],
    citations: [
      'Whelton PK, Carey RM, et al. Ambulatory vs. Office Blood Pressure Monitoring in Primary Prevention. Circulation. 2025;151(4):302–318.',
      'Alderbrook Cardiology Consensus Statement. Standardized Home Blood Pressure Logging for Patients. 2026.',
    ],
  },
  {
    id: 'calm-pediatric-fever-guide',
    accessionCode: 'AMC-2026-105',
    tier: 'featured',
    department: 'Pediatrics',
    title: 'A Parent’s Calm Framework for Childhood Fevers: When to Comfort and When to Call',
    deck: 'Fever is an immune response, not an enemy. Here is how pediatricians evaluate comfort, hydration, and red-flag symptoms at every age.',
    publishedAt: 'Nov 14, 2026',
    publishedIso: '2026-11-14',
    readTimeMinutes: 5,
    authorId: 'claire-beaumont',
    reviewerName: 'Dr. Sarah Jenkins, MD',
    image: '/src/assets/images/pediatrics_care_room_1795889783274.jpg',
    imageAlt: 'Pediatrician smiling warmly across an ash wood table while speaking with a mother and young child in a sunlit consultation room.',
    imageCaption: 'Fig. 3 — Family consultation inside the Atrium Garden Pediatric Clinic, designed to reduce clinical anxiety for young children.',
    keyTakeaways: [
      'In children older than 3 months, behavior and hydration matter more than the exact decimal on the thermometer.',
      'Weight-based dosing of acetaminophen or ibuprofen should aim for comfort, never chasing a flat 98.6°F reading.',
      'Any rectal temperature of 100.4°F (38.0°C) or higher in an infant under 3 months warrants prompt same-day medical evaluation.',
    ],
    pullQuote:
      'Treat the child, not the thermometer. A playful toddler at 102°F needs fluids and rest far more than aggressive cooling.',
    sections: [
      {
        id: 'why-fever-exists',
        heading: 'Reframing What a Fever Signals',
        paragraphs: [
          'Few symptoms trigger midnight worry faster than a warm forehead. Yet physiologically, fever is an orchestrated defense: raising the hypothalamic set-point slows viral replication and accelerates white blood cell trafficking.',
          'When parents understand that fever itself rarely causes harm below extreme environmental thresholds, clinic conversations shift from panic to observant, steady care.',
        ],
        marginNote: {
          label: 'Age Thresholds',
          text: 'Under 3 months: Call immediately for >= 100.4°F (38.0°C). Over 3 months: Watch alertness, wet diapers, and breathing ease.',
        },
      },
      {
        id: 'hydration-and-red-flags',
        heading: 'Practical Comfort & Clear Warning Signs',
        paragraphs: [
          'Small, frequent sips of oral rehydration solution, breast milk, or diluted broth prevent dehydration better than large glasses. Dress the child in a single light layer and skip cold sponge baths, which trigger shivering and raise core heat.',
          'Always seek prompt evaluation if a child shows labored breathing, inconsolable lethargy even after fever eases, stiff neck, purple non-blanching spots, or fewer than three wet diapers in twenty-four hours.',
        ],
      },
    ],
    citations: [
      'Sullivan JE, Farrar HC. Fever and Antipyretic Use in Children: Clinical Practice Update. Pediatrics. 2025;155(2):e20240611.',
      'Alderbrook Pediatric Urgent Triage Handbook for Families, 4th Edition. 2026.',
    ],
  },
  {
    id: 'deep-sleep-glymphatic-clearance',
    accessionCode: 'AMC-2026-101',
    tier: 'featured',
    department: 'Neurology',
    title: 'Slow-Wave Sleep and the Brain’s Nightly Maintenance Cycle',
    deck: 'New imaging insights from our Sleep Neurology unit reveal how uninterrupted deep sleep clears metabolic byproducts and protects long-term memory.',
    publishedAt: 'Nov 08, 2026',
    publishedIso: '2026-11-08',
    readTimeMinutes: 8,
    authorId: 'kenji-tanaka',
    reviewerName: 'Dr. Hannah Lindqvist, PsyD',
    image: '/src/assets/images/neurology_imaging_study_1795889784238.jpg',
    imageAlt: 'Open neurology textbook and reading glasses on a cool slate desk inside Alderbrook’s quiet medical research library.',
    imageCaption: 'Fig. 4 — Research monographs and clinical sleep-architecture notes from the Neurosciences Wing.',
    keyTakeaways: [
      'During slow-wave NREM sleep, interstitial fluid channels expand to flush amyloid and tau metabolic waste.',
      'Consistent wake times anchor circadian sleep pressure more reliably than fluctuating weekend bedtimes.',
      'Late-evening alcohol fragments second-half REM sleep and suppresses restorative slow-wave amplitude.',
    ],
    pullQuote:
      'Sleep is not passive downtime; it is an active nocturnal housekeeping shift that the waking brain simply cannot perform.',
    sections: [
      {
        id: 'glymphatic-physiology',
        heading: 'How the Glymphatic System Wakes Up at Night',
        paragraphs: [
          'Unlike every other organ, the brain lacks conventional lymphatic vessels inside its parenchyma. Instead, cerebrospinal fluid pulses along arterial channels during deep slow-wave sleep, washing through neural tissue and clearing soluble proteins accumulated during daytime cognition.',
          'When chronic sleep restriction cuts slow-wave duration short, that clearance slows—explaining why even two nights of fragmented rest noticeably dull executive attention and word recall.',
        ],
        marginNote: {
          label: 'Neurology Note',
          text: 'Slow-wave sleep predominates in the first 3 hours after sleep onset. Delaying bedtime past midnight often compresses this window.',
        },
      },
      {
        id: 'practical-sleep-anchoring',
        heading: 'Three Evidence-Backed Sleep Anchors',
        paragraphs: [
          'Rather than rigid perfectionism around eight-hour targets, we coach patients to protect three biological anchors: morning outdoor light within thirty minutes of waking, a 60-minute wind-down buffer away from bright screens, and a bedroom kept cool between 65°F and 67°F.',
          'If persistent snoring, morning headaches, or daytime micro-sleep occur despite adequate hours in bed, an overnight home sleep study can quickly rule out obstructive apnea.',
        ],
      },
    ],
    citations: [
      'Nedergaard M, Goldman SA. Glymphatic Failure as a Final Common Pathway in Neurodegeneration. Science Translational Medicine. 2025;17(782).',
      'Tanaka K, et al. Slow-Wave Coherence and Daytime Executive Recall in Middle-Aged Adults. Alderbrook Neurology Review. 2026;11:44–59.',
    ],
  },
  {
    id: 'metabolic-health-continuous-signals',
    accessionCode: 'AMC-2026-096',
    tier: 'archive',
    department: 'Preventive Care',
    title: 'Post-Meal Walking and Glycemic Stability: Why Ten Minutes Matters',
    deck: 'Brief, gentle movement right after dinner recruits skeletal muscle glucose transporters independently of insulin spikes.',
    publishedAt: 'Oct 30, 2026',
    publishedIso: '2026-10-30',
    readTimeMinutes: 5,
    authorId: 'david-okafor',
    reviewerName: 'Dr. Sarah Jenkins, MD',
    keyTakeaways: [
      'A 10-to-15 minute stroll within 30 minutes of finishing a meal blunts post-prandial glucose peaks by up to 24%.',
      'Muscle contraction activates GLUT4 transport without requiring extra pancreatic insulin output.',
      'Consistency after the largest daily meal yields greater HbA1c improvement than a single vigorous weekend workout.',
    ],
    pullQuote:
      'You do not need athletic gear or an hour at the gym to change evening glucose curves; a unhurried neighborhood walk after dinner works immediately.',
    sections: [
      {
        id: 'muscle-as-sponge',
        heading: 'The Physiology of Post-Prandial Movement',
        paragraphs: [
          'Following a carbohydrate-containing meal, blood glucose typically crests between forty and seventy-five minutes later. Sitting immobile during this window leaves all clearance work to insulin signaling alone.',
          'Gentle contraction of the large leg muscles opens an alternate doorway—GLUT4 translocation—drawing circulating glucose directly into working muscle fibers as clean fuel.',
        ],
        marginNote: {
          label: 'Clinic Metric',
          text: 'Even slow pacing at 2.0–2.5 mph produced measurable reductions in glycemic variability across our 12-week primary care cohort.',
        },
      },
      {
        id: 'building-a-sustainable-habit',
        heading: 'Pairing Movement With Existing Routines',
        paragraphs: [
          'In our Preventive Medicine clinic, patients succeed longest when they attach the walk to an established cue: clearing the dinner table, walking the dog, or listening to a ten-minute evening audio briefing.',
        ],
      },
    ],
    citations: [
      'Buffey AJ, et al. Acute Effects of Postprandial Walking on Glycemic Excursions. Sports Medicine. 2024;54(6):1421–1435.',
    ],
  },
  {
    id: 'vagal-breathing-cardiac-recovery',
    accessionCode: 'AMC-2026-091',
    tier: 'archive',
    department: 'Mental Health',
    title: 'Slow Paced Breathing in Cardiac Rehabilitation: Rebalancing the Nervous System',
    deck: 'How six breaths per minute with extended exhalations strengthens heart rate variability and eases post-diagnosis anxiety.',
    publishedAt: 'Oct 22, 2026',
    publishedIso: '2026-10-22',
    readTimeMinutes: 6,
    authorId: 'hannah-lindqvist',
    reviewerName: 'Dr. Sarah Jenkins, MD',
    keyTakeaways: [
      'Extending the exhale longer than the inhale (e.g., 4 seconds in, 6 seconds out) stimulates vagal parasympathetic tone.',
      'Ten minutes of daily paced breathing lowered resting systolic pressure by 4–6 mmHg in cardiac rehab participants.',
      'Addressing health-related hypervigilance early improves adherence to physical rehabilitation.',
    ],
    pullQuote:
      'After a cardiac event, patients often feel betrayed by their own bodies. Breath pacing gives them a tangible, repeatable lever to restore calm.',
    sections: [
      {
        id: 'mind-heart-axis',
        heading: 'The Two-Way Street Between Breath and Pulse',
        paragraphs: [
          'Every inhalation gently accelerates heart rate; every slow exhalation activates the vagus nerve to decelerate it. This natural oscillation—respiratory sinus arrhythmia—is a hallmark of resilient autonomic balance.',
          'Following hospitalization, anxiety frequently traps patients in rapid, shallow upper-chest breathing. Re-training diaphragmatic cadence twice daily breaks that feedback loop without medication.',
        ],
        marginNote: {
          label: '4–6 Cadence',
          text: 'Inhale softly through the nose for 4 seconds; exhale steadily through pursed lips for 6 seconds. Repeat for 5–10 minutes.',
        },
      },
    ],
    citations: [
      'Zaccaro A, et al. Slow Breathing Psychophysiology & Autonomic Variability. Frontiers in Human Neuroscience. 2024;18:1182.',
    ],
  },
  {
    id: 'strength-training-longevity-joints',
    accessionCode: 'AMC-2026-087',
    tier: 'archive',
    department: 'Orthopedics',
    title: 'Protecting Aging Knees and Hips Through Progressive Resistance, Not Complete Rest',
    deck: 'Why cartilage thrives on measured mechanical loading and how two weekly strength sessions reduce joint stiffness.',
    publishedAt: 'Oct 15, 2026',
    publishedIso: '2026-10-15',
    readTimeMinutes: 6,
    authorId: 'david-okafor',
    reviewerName: 'Dr. Kenji Tanaka, MD, PhD',
    keyTakeaways: [
      'Cartilage lacks direct blood vessels and relies on cyclic compression and release to draw in synovial nutrients.',
      'Strengthening quadriceps and hip abductors absorbs shock that would otherwise transmit directly to joint surfaces.',
      'Mild soreness (<3/10) that resolves within 24 hours is a normal adaptive signal, not joint damage.',
    ],
    pullQuote:
      'Complete rest feels protective in the short term, but unloaded cartilage steadily loses resilience. Smart, graded strength is joint insurance.',
    sections: [
      {
        id: 'loading-cartilage',
        heading: 'Motion Is Lubrication',
        paragraphs: [
          'Many adults with early knee osteoarthritis stop climbing stairs or lifting weights out of fear of "wearing down" remaining cartilage. Ironically, prolonged inactivity starves chondrocytes of the fluid exchange they depend on.',
          'Our Orthopedic Rehabilitation team designs controlled, pain-respecting resistance programs—starting with seated leg extensions, isometric wall sits, and step-ups—before advancing load gradually.',
        ],
        marginNote: {
          label: 'Pain Rule',
          text: 'Use the 24-hour check: exercise discomfort should stay <= 3/10 and return to baseline by the next morning.',
        },
      },
    ],
    citations: [
      'Bannuru RR, et al. OARSI Guidelines for Non-Surgical Management of Knee & Hip Osteoarthritis. Osteoarthritis Cartilage. 2025;33(1):12–29.',
    ],
  },
  {
    id: 'recognizing-migraine-prodrome',
    accessionCode: 'AMC-2026-082',
    tier: 'archive',
    department: 'Neurology',
    title: 'Reading the Early Warning Signs of Migraine Hours Before Pain Begins',
    deck: 'Yawning, neck stiffness, and light sensitivity are not separate quirks—they are the prodrome phase when targeted relief works best.',
    publishedAt: 'Oct 07, 2026',
    publishedIso: '2026-10-07',
    readTimeMinutes: 5,
    authorId: 'kenji-tanaka',
    reviewerName: 'Dr. Claire Beaumont, MD',
    keyTakeaways: [
      'Nearly 60% of migraine patients experience subtle hypothalamic prodrome cues 6 to 24 hours before headache onset.',
      'Acute treatments taken during early mild stages terminate attacks twice as reliably as delayed dosing.',
      'Tracking sleep shifts, hydration, and barometric changes reveals personal trigger thresholds rather than single culprits.',
    ],
    pullQuote:
      'Migraine is a whole-brain sensory state, not merely a headache. Learning your prodrome turns reactive suffering into early intervention.',
    sections: [
      {
        id: 'prodrome-clues',
        heading: 'What Happens Before the Pain',
        paragraphs: [
          'Patients often describe unexplained neck tightness, sudden food cravings, repetitive yawning, or difficulty finding words the afternoon before a migraine. Functional MRI studies show hypothalamic activation during this exact window.',
          'Recognizing these cues lets patients hydrate, dim harsh glare, and take prescribed acute therapy early—often preventing the central pain cascade altogether.',
        ],
        marginNote: {
          label: 'Trigger Stacking',
          text: 'One missed meal or one late night rarely triggers an attack alone; stacked stressors crossing your threshold do.',
        },
      },
    ],
    citations: [
      'Goadsby PJ, Holland PR. Pathophysiology of the Migraine Prodrome. Lancet Neurology. 2025;24(5):401–414.',
    ],
  },
  {
    id: 'early-screen-habits-pediatric-vision',
    accessionCode: 'AMC-2026-078',
    tier: 'archive',
    department: 'Pediatrics',
    title: 'Outdoor Daylight and Myopia Prevention in School-Age Children',
    deck: 'Two hours of daily outdoor play slows nearsighted progression more effectively than blue-light glasses alone.',
    publishedAt: 'Sep 29, 2026',
    publishedIso: '2026-09-29',
    readTimeMinutes: 4,
    authorId: 'claire-beaumont',
    reviewerName: 'Dr. David Okafor, MD, MPH',
    keyTakeaways: [
      'Bright natural outdoor light triggers retinal dopamine release, which regulates healthy eyeball elongation during growth.',
      'Following the 20-20-20 visual break rule relieves near-focus accommodative strain during homework.',
      'Annual pediatric vision screenings catch subtle refractive shifts before classroom fatigue sets in.',
    ],
    pullQuote:
      'The single strongest prescription we write for growing eyes isn’t a lens coating—it is time spent looking at distant horizons outdoors.',
    sections: [
      {
        id: 'retinal-dopamine',
        heading: 'Why Outdoor Luminance Protects Growing Eyes',
        paragraphs: [
          'Indoor classroom lighting averages 300 to 500 lux; even an overcast afternoon outdoors delivers 10,000 lux or more. That bright spectrum stimulates retinal dopamine pathways that signal the eye to stop elongating excessively.',
          'Encouraging outdoor recess, after-school walks, and holding books at least an elbow-to-wrist distance away provides lasting protection.',
        ],
      },
    ],
    citations: [
      'Jonas JB, et al. Outdoor Time and Childhood Myopia Incidence: A Multi-Center Cohort. Ophthalmology. 2025;132(2):188–197.',
    ],
  },
  {
    id: 'burnout-cognitive-fatigue-recovery',
    accessionCode: 'AMC-2026-074',
    tier: 'archive',
    department: 'Mental Health',
    title: 'Distinguishing Everyday Exhaustion From Clinical Burnout',
    deck: 'When weekend rest no longer restores focus, structured psychological boundaries and nervous-system recovery are needed.',
    publishedAt: 'Sep 18, 2026',
    publishedIso: '2026-09-18',
    readTimeMinutes: 7,
    authorId: 'hannah-lindqvist',
    reviewerName: 'Dr. Kenji Tanaka, MD, PhD',
    keyTakeaways: [
      'Ordinary fatigue resolves after restorative sleep; burnout persists as emotional depletion and cognitive cynicism.',
      'Checking thyroid, ferritin, and vitamin B12 panels rules out overlapping medical mimics of exhaustion.',
      'Micro-recovery intervals—ten unscheduled minutes between high-stakes tasks—prevent cumulative allostatic load.',
    ],
    pullQuote:
      'Burnout is not a personal willpower flaw; it is a predictable physiological signal that output has outpaced recovery for too long.',
    sections: [
      {
        id: 'medical-differential',
        heading: 'First, Rule Out Medical Mimics',
        paragraphs: [
          'Before labeling persistent brain fog and fatigue as purely psychological, our behavioral health clinic coordinates with primary care to screen iron stores, thyroid function, and sleep quality.',
          'Once medical contributors are addressed, restoring agency—small protected blocks of autonomy, clear end-of-day transitions, and social connection—rebuilds cognitive bandwidth steadily.',
        ],
        marginNote: {
          label: 'Clinical Screening',
          text: 'Routine fatigue workup at Alderbrook checks CBC, Ferritin, TSH, Vitamin D, and B12 alongside validated stress inventories.',
        },
      },
    ],
    citations: [
      'Maslach C, Leiter MP. Burnout & Allostatic Load in High-Demand Professions. Annual Review of Clinical Psychology. 2025;21:89–112.',
    ],
  },
];

export const INITIAL_COMMENTS: Record<string, ReaderComment[]> = {
  'architecture-of-calm-healing': [
    {
      id: 'c-101',
      articleId: 'architecture-of-calm-healing',
      authorName: 'Margaret Holloway',
      roleOrContext: 'Former Cardiac Step-Down Patient',
      createdAt: 'Nov 25, 2026',
      body: 'Recovering in the East Wing last spring felt completely different from previous hospital stays. Being able to see trees from my bed and sleeping without constant hallway beeping made the first week bearable.',
      physicianReply: {
        physicianName: 'Dr. Sarah Jenkins, MD',
        replyText:
          'Thank you for sharing your experience, Margaret. Feedback from patients in the East Wing directly guides our upcoming West Pavilion renovations.',
      },
    },
  ],
  'silent-hypertension-thresholds': [
    {
      id: 'c-102',
      articleId: 'silent-hypertension-thresholds',
      authorName: 'Robert Alvarez',
      roleOrContext: 'Community Reader',
      createdAt: 'Nov 20, 2026',
      body: 'Should I log blood pressure before or after taking my morning medication?',
      physicianReply: {
        physicianName: 'Dr. Sarah Jenkins, MD',
        replyText:
          'Great question—take your morning reading before your morning dose and before coffee, after sitting quietly for five minutes. That gives your doctor a clear trough measurement.',
      },
    },
  ],
};
