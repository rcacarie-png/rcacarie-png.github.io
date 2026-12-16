// All copy lives here. Every figure comes from Robin's own repos, reports and
// validated proof library. Client names are anonymised; no prices are shown.
// Rule of thumb for this version: one idea per block on the page; the detail
// lives in the case-study drawer.

export type Dual = { eng: string; exec: string }
export type Link = { label: string; url: string }

export const profile = {
  name: 'Robin Cacarié',
  role: 'Forward Deployed AI Engineer',
  email: 'robincacarier@gmail.com',
  linkedin: 'https://www.linkedin.com/in/robincacarie',
  github: 'https://github.com/rcacarie-png',
}

export const dual: Record<string, Dual> = {
  hero: {
    eng: 'Agents, RAG, evals and data pipelines, shipped inside real companies.',
    exec: 'I find where AI pays off, build it in weeks, and prove the gain.',
  },
  workIntro: {
    eng: 'Five builds, each presented live in 3D. Open any of them for the architecture and the evals.',
    exec: 'Five projects, each pitched live. Open any of them for the business case.',
  },
  fieldIntro: {
    eng: 'Agents and tools I build inside client companies, on their data.',
    exec: 'Four-week AI pilots with business teams, ending in an ROI read-out.',
  },
}

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }
export const stats: { eng: Stat[]; exec: Stat[] } = {
  eng: [
    { value: 93, suffix: '%', label: 'agent accuracy on a frozen test set' },
    { value: 1460, label: 'tests behind a client agent system' },
    { value: 0, suffix: '/15', label: 'prompt injections that got through' },
  ],
  exec: [
    { value: 32, prefix: '€', suffix: 'k', label: 'yearly gains proven in a 4-week pilot' },
    { value: 5, suffix: '×', label: 'faster product-data processing' },
    { value: 350, suffix: '+', label: 'AI use cases mapped with clients' },
  ],
}

/* ------------------------------------------------------------------ field (Idoption) */
export const pilot = {
  kicker: 'B2B food distributor · 4 entities',
  title: 'Kick-off to ROI read-out in four weeks.',
  text: {
    eng: 'I co-ran the hackathons and advanced training, built two of the pilot’s tools, and co-built the ROI model.',
    exec: 'I was the client’s day-to-day contact, from first workshop to the read-out for leadership.',
  } as Dual,
  numbers: [
    { v: '€32k', l: 'per year, demonstrated' },
    { v: '10 → 2 min', l: 'per product record' },
    { v: '20', l: 'people impacted' },
  ],
}

export type FieldItem = { title: string; kicker: string; text: Dual; detail: Dual }
export const fieldItems: FieldItem[] = [
  {
    kicker: 'Product master data',
    title: 'AI proposes, humans decide.',
    text: { eng: 'Python checks + six agents for judgment calls.', exec: 'Product records checked 5× faster, a person approves every fix.' },
    detail: {
      eng: 'Python runs every deterministic check; agents only handle judgment calls. About 85% of ~17,500 records are filtered before any model call. Token budget measured per call, batching cuts input ÷6. ~1,460 green tests. Output: an Excel import a human validates for the ERP.',
      exec: 'Records that took 10 minutes to check now take 2. No price, stock or customer data ever goes to the AI. Dedicated screens for the data manager, the domain expert (voice dictation) and the admin.',
    },
  },
  {
    kicker: 'Orders by e-mail',
    title: 'An order desk that shows its work.',
    text: { eng: 'Prototype in 3 weeks: every value linked to its source.', exec: 'Staff validate orders instead of retyping them.' },
    detail: {
      eng: '68 commits in 3 weeks. An agent sorts incoming order e-mails; the app shows the order PDF next to the structured order, and hovering a value highlights its source (pdf.js + coordinate overlays). Rules: customer habits, delivery plan, catalogue price. React/TS, Node.',
      exec: 'About 500 orders a day arrive by e-mail and are typed by hand. The prototype reads them, checks them against each customer’s habits and price list, and puts the evidence next to every value. Estimated: the biggest gain of the pilot.',
    },
  },
  {
    kicker: 'Food manufacturer · 500+ people',
    title: '73 meetings, one ROI case.',
    text: { eng: 'Per-agent ROI model and impact × priority matrix.', exec: 'Monthly quality analysis: from 3 hours to under 10 minutes.' },
    detail: {
      eng: 'Consolidated a 3-month pilot across 8 business units into a per-agent ROI model, separating demonstrated, partial and potential gains.',
      exec: 'Mailings went from 20 to 5 minutes, tender studies from about a week to half a day (partial). I built the read-out leadership used to decide what comes next.',
    },
  },
  {
    kicker: 'Sales ops · n8n',
    title: 'Zero no-shows, zero unsupervised e-mails.',
    text: { eng: 'n8n + a Dust agent, human-in-the-loop by design.', exec: 'Prospects confirmed and reminded automatically, reviewed by a human.' },
    detail: {
      eng: '9 steps: confirm, remind, day-before check, SMS, digest, outcome, reschedule on real free slots, weekly KPI. The agent drafts into Outlook, CRM is read-only, Slack for alerts.',
      exec: 'Missed demos cost pipeline. This workflow confirms, reminds and reschedules prospects, and no e-mail leaves without a human reading it.',
    },
  },
  {
    kicker: 'Delivery',
    title: 'Six agents that write the meeting notes.',
    text: { eng: 'Transcript in, Gmail draft out, never auto-sent.', exec: 'A clean client follow-up within minutes of every meeting.' },
    detail: {
      eng: 'One agent per meeting type (kick-off, hackathon, diagnostic, ROI, read-out, open desk). Uncertain facts are flagged, attendees checked read-only against the calendar.',
      exec: 'The consultant reviews and sends. Nothing goes out unchecked.',
    },
  },
  {
    kicker: 'Operations',
    title: '762 meetings → 23 playbooks.',
    text: { eng: 'Co-led the process map of how we deliver.', exec: 'Every consultant now runs a mission the same proven way.' },
    detail: {
      eng: 'Mined 762 recorded meetings (365 read in full) into 23 mission types and 76 playbooks, splitting deterministic workflow steps from agentic ones.',
      exec: 'Written from what we really do in front of clients, not from theory.',
    },
  },
]

/* ------------------------------------------------------------------ projects */
export type Project = {
  id: string
  index: string
  title: string
  tagline: string
  context: string
  year: string
  team: string
  role: string
  accent: string
  pitch: Dual
  keys: { v: string; l: string }[]
  stack: string[]
  video?: string
  poster: string
  phone?: string[]
  logo?: string
  stills: string[]
  body: Dual
  bullets: Dual[]
  flow: { t: string; d: string }[]
  links: Link[]
}

export const projects: Project[] = [
  {
    id: 'hubble',
    index: '01',
    title: 'Hubble Agent',
    tagline: 'An agent on Mistral Small 4 that knows when to say “I don’t know”.',
    context: 'Generative AI · Albert School',
    year: '2026',
    team: 'Team of 4',
    role: 'Tools, tracing, CI, live demo',
    accent: '#8fb4ff',
    pitch: {
      eng: 'LangGraph agent with 7 tools: hybrid RAG over 497 Hubble releases, the SIMBAD API and astropy calculators. Cites sources, abstains when unsure.',
      exec: 'A research assistant that shows its sources and refuses to guess. Right 93% of the time on unseen questions, for a tenth of a cent each.',
    },
    keys: [
      { v: '93%', l: 'on a frozen test set' },
      { v: '28%', l: 'for the bare model' },
    ],
    stack: ['Mistral Small 4', 'mistral-embed', 'LangGraph', 'FAISS + BM25'],
    video: 'media/hubble.mp4',
    poster: 'media/hubble.jpg',
    stills: ['media/hubble-1.jpg', 'media/hubble-2.jpg', 'media/hubble-3.jpg', 'media/hubble-4.jpg'],
    body: {
      eng: 'Questions that need documents, database facts and computation at once. The agent routes between hybrid retrieval (FAISS + BM25, Reciprocal Rank Fusion), the SIMBAD astronomy API and deterministic astropy tools, cites its sources and abstains when the evidence is missing. Evaluated on 60 human-checked golden questions, with a test split frozen early and run once.',
      exec: 'Most chatbots answer confidently even when they don’t know. This one combines documents, a live scientific database and calculations, shows where every answer comes from, and says “I don’t know” when it should. On questions it had never seen, it was right 93% of the time, against 28% for the model alone.',
    },
    bullets: [
      { eng: '100% abstention accuracy, 88% tool-routing accuracy, $0.0011 and 2.5 s per question', exec: 'Never answered a question it couldn’t support' },
      { eng: '17/17 injected failures handled: timeouts, bad JSON, unknown tools, prompt injection', exec: 'We broke it on purpose 17 times; it recovered every time' },
      { eng: 'LLM-as-judge audited: Mistral vs Claude judges, position bias and self-enhancement measured', exec: 'We checked the checker: two independent AI judges' },
      { eng: 'My part: astro_calc and sky_visibility tools (14 unit tests), the cost/latency tracer, CI, live demo', exec: 'My part: the calculation tools, cost tracking, and the live demo' },
    ],
    flow: [
      { t: 'Question', d: 'routed by a LangGraph agent, 8-step cap' },
      { t: '7 tools', d: 'hybrid RAG · SIMBAD API · astropy' },
      { t: 'Validation', d: 'JSON schemas, retries, injection defences' },
      { t: 'Answer', d: 'cited sources, or an explicit abstention' },
      { t: 'Eval & traces', d: 'golden set, judge audit, $ and ms per call' },
    ],
    links: [{ label: 'Open the 3D pitch', url: 'https://hubble-pitch.vercel.app' }],
  },
  {
    id: 'marketplace',
    index: '02',
    title: 'Ask Albert',
    tagline: 'A help-centre RAG that a fake seller page can’t fool.',
    context: 'LLM Fundamentals · Albert School',
    year: '2026',
    team: 'Team of 5',
    role: 'Built the RAG, router and extractor',
    accent: '#3d7bff',
    pitch: {
      eng: 'Grounded answers from 6 policy PDFs, Pydantic-validated citations checked in code, seller pages treated as untrusted input.',
      exec: 'A support assistant that only answers from official policy, and stopped repeating a planted lie: 14 times out of 15 down to 0.',
    },
    keys: [
      { v: '0/15', l: 'injections got through' },
      { v: '$2.25', l: 'per 1,000 questions' },
    ],
    stack: ['RAG', 'multilingual-e5', 'FAISS', 'Pydantic'],
    video: 'media/rag.mp4',
    poster: 'media/rag.jpg',
    stills: ['media/rag-1.jpg', 'media/rag-2.jpg', 'media/rag-3.jpg', 'media/rag-4.jpg'],
    body: {
      eng: 'Customer questions for a beauty marketplace, answered only from 6 policy PDFs, with citations and an explicit “I don’t know”. Sentence-level chunks, multilingual-e5 embeddings, exact FAISS top-3, structured output (answer · answerable · citations) validated by Pydantic with re-prompts, and code-level checks that every citation is a retrieved passage.',
      exec: 'Without the help centre, the model invented 8 answers out of 10. With it, none. We compared three prompting strategies on 30 questions, three runs each, and recommended the cheapest one with zero errors. The whole study cost $1.59.',
    },
    bullets: [
      { eng: 'Closed-book: 8/10 wrong. With retrieval: 0/10 wrong', exec: '8 wrong answers out of 10 became 0' },
      { eng: 'Long context rejected on cost: ~16.5k tokens, 8× the RAG cost', exec: '8× cheaper than “just paste everything”' },
      { eng: 'Sibling ticket extractor: order, amount and carrier 100% correct on 30 cases', exec: 'Also built: a ticket reader with zero errors on 30 tests' },
    ],
    flow: [
      { t: 'Policy PDFs', d: '60 sentence-level passages, ≤300 tokens' },
      { t: 'Retrieve', d: 'exact FAISS search, top 3' },
      { t: 'Generate', d: 'structured: answer · answerable · citations' },
      { t: 'Verify in code', d: 'citations ⊂ retrieved, nothing leaks out' },
      { t: 'Evaluate', d: '30 q × 3 strategies × 3 runs, bias-controlled judge' },
    ],
    links: [],
  },
  {
    id: 'datathlon',
    index: '03',
    title: 'Retail Data Platform',
    tagline: 'Two decisions every morning, answered by 6 a.m.',
    context: 'Data Engineering & Cloud',
    year: '2026',
    team: 'Team of 3',
    role: 'Owned transformation, orchestration & cost',
    accent: '#6f7bff',
    pitch: {
      eng: 'GCS → Snowflake → dbt (77 tests) with a quarantine layer, Cloud Run on a schedule, all in Terraform.',
      exec: 'Which promotions to push, which stores to restock. Answered every morning, bad data caught before any dashboard, for about $3 a month.',
    },
    keys: [
      { v: '77', l: 'dbt tests' },
      { v: '~$3', l: 'per month to run' },
    ],
    stack: ['GCP', 'Snowflake', 'dbt', 'Terraform'],
    video: 'media/datathlon.mp4',
    poster: 'media/datathlon.jpg',
    stills: ['media/dat-1.jpg', 'media/dat-2.jpg', 'media/dat-3.jpg', 'media/dat-4.jpg'],
    body: {
      eng: 'Web-shop Postgres, till and stock files and weather/holiday APIs land in GCS, then Snowflake bronze via MERGE/COPY INTO. dbt builds silver, quarantine and gold. Cloud Scheduler fires a Cloud Run job at 05:30, Snowflake Tasks at 06:00, failures e-mail the team. Terraform for everything, PII masking, showback and budgets.',
      exec: 'A sports retailer needs two answers each morning: which promotions to push and which stores will run out. The platform answers both by 6 a.m., isolates bad data before it reaches a dashboard, and costs about $3 a month to run.',
    },
    bullets: [
      { eng: 'Live incident: 104 bad till lines, 19.2% quarantined, 0 unaccounted', exec: 'Bad data isolated live in front of the jury, nothing lost' },
      { eng: 'FinOps: the Streamlit app burned as much as the pipeline → 5-min sleep timeout', exec: 'Found the dashboard cost as much as the pipeline, and fixed it' },
      { eng: 'I owned dbt models, quarantine rules, Tasks, Cloud Run, retries, alerts and the GCP budget', exec: 'I owned the daily engine and the cloud bill' },
    ],
    flow: [
      { t: 'Sources', d: 'Cloud SQL · files · weather & holiday APIs' },
      { t: 'Land', d: 'GCS europe-west3 → Snowflake BRONZE' },
      { t: 'Transform', d: 'dbt SILVER · QUARANTINE · GOLD' },
      { t: 'Orchestrate', d: 'Scheduler 05:30 → Cloud Run → Tasks 06:00' },
      { t: 'Serve', d: 'Streamlit in Snowflake, read-only role' },
    ],
    links: [],
  },
  {
    id: 'foodylog',
    index: '04',
    title: 'FoodyLog',
    tagline: 'Snap your fridge. Eat what needs eating first.',
    context: 'Albert Native · idea → MVP',
    year: '2026',
    team: 'Team of 4',
    role: 'Owner of the AI layer',
    accent: '#5fae84',
    pitch: {
      eng: 'Flutter + FastAPI + a vision LLM chosen by benchmark. Food safety handled by rules and reference data, never by the model.',
      exec: 'A photo of the fridge becomes an inventory, “eat-first” picks and recipes. About €0.10 per user per month.',
    },
    keys: [
      { v: '4', l: 'vision models benchmarked' },
      { v: '~€0.10', l: 'per user per month' },
    ],
    stack: ['Flutter', 'FastAPI', 'Gemini', 'Docker'],
    poster: 'media/foody-2.jpg',
    phone: ['media/foody-1.jpg', 'media/foody-2.jpg', 'media/foody-3.jpg', 'media/foody-4.jpg'],
    logo: 'media/foody-logo.png',
    stills: ['media/foody-1.jpg', 'media/foody-2.jpg', 'media/foody-3.jpg', 'media/foody-4.jpg'],
    body: {
      eng: 'Flutter app + FastAPI backend calling Gemini Flash-Lite for vision and recipes, with model fallback. We benchmarked 4 vision models on 40 annotated photos before choosing. Expiry dates come from USDA FoodKeeper data, not the LLM; rule-based checks cover 162 foods, allergens and diets. Docker image on Render (Frankfurt), auto-deploy.',
      exec: 'Photograph your fridge, pantry or a receipt and get your food inventory, what to eat first, recipes and a shopping list. Anything safety-related (expiry, allergens) is handled by rules and reference data, never guessed by the AI. Investor demo day: December 2026.',
    },
    bullets: [
      { eng: 'Gemini 64% precision / 76% recall vs OWLv2 39/51, Florence-2 64/30, Qwen3-VL-4B 31/56', exec: 'Four AI models tested on our own photos; the best one won' },
      { eng: 'Deterministic layer for food safety; the LLM never decides an expiry date', exec: 'The AI never decides what is safe to eat' },
    ],
    flow: [
      { t: 'Photo', d: 'fridge, pantry or receipt' },
      { t: 'Vision LLM', d: 'item detection, with fallback models' },
      { t: 'Rules', d: 'FoodKeeper shelf life, allergens, diets' },
      { t: 'Plan', d: 'eat-first ranking, recipes, shopping list' },
    ],
    links: [],
  },
  {
    id: 'lego',
    index: '05',
    title: 'Brickopolis',
    tagline: 'An AI strategy for the LEGO Group, pitched to an exco.',
    context: 'AI Transformation Strategy',
    year: '2026',
    team: 'Team of 5',
    role: 'Team pitch to an exec jury',
    accent: '#ff4a3d',
    pitch: {
      eng: 'Use-case portfolio sized by value at stake, scenario NPVs, IRR vs hurdle, and a cost-of-inaction baseline. Delivered as a 3D island.',
      exec: 'The ask: €120M over 3 years, released gate by gate. The diagnosis: governance, not technology, is the bottleneck.',
    },
    keys: [
      { v: '29%', l: 'IRR vs 13% hurdle' },
      { v: '€120M', l: 'released gate by gate' },
    ],
    stack: ['Business case', 'NPV / IRR', 'Operating model', 'three.js'],
    video: 'media/lego.mp4',
    poster: 'media/lego.jpg',
    stills: ['media/lego-1.jpg', 'media/lego-2.jpg', 'media/lego-3.jpg', 'media/lego-4.jpg'],
    body: {
      eng: 'Built from public data (2025 annual report). Four sequenced use cases in a 60-30-10 portfolio, hub-and-spoke operating model, scenario NPVs, IRR against hurdle, a cost-of-inaction baseline, a risk register (AI Act, children’s data) and a 90-day plan with named owners.',
      exec: 'Ask for €120M over 3 years, but release it only if dated gates at month 12 and 24 are met, with kill criteria. Four use cases, €90M a year of value by year 3, payback at month 31. Format: a 10-minute pitch, then 10 minutes of exco questions.',
    },
    bullets: [
      { eng: 'Expected value +€9M vs −€40M for doing nothing; NPVs −30 / +10 / +45 across scenarios', exec: 'Doing nothing was shown to be the most expensive option' },
      { eng: 'Hub-and-spoke, 60/40 internal/external talent, risk register', exec: 'Who owns AI, who builds it, what could go wrong, with owners and dates' },
    ],
    flow: [
      { t: 'Diagnose', d: 'readiness & governance gaps' },
      { t: 'Prioritise', d: '60-30-10 use-case portfolio' },
      { t: 'Size', d: 'scenarios, IRR, cost of inaction' },
      { t: 'Gate', d: 'M12 & M24 go/no-go, kill criteria' },
    ],
    links: [],
  },
]

/* ------------------------------------------------------------------ long tail */
export type Mini = { title: string; desc: Dual; tags: string; url?: string }
export const more: Mini[] = [
  { title: 'Master Learner', desc: { eng: 'Nightly agent pipeline: lectures → notes and 1,414 quiz questions.', exec: 'AI turns each day’s lectures into notes and quizzes for my class.' }, tags: 'Agents · Next.js', url: 'https://master-learner.vercel.app' },
  { title: 'Pay-Equity Audit', desc: { eng: 'LightGBM, calibration (ECE 0.009), SHAP, FastAPI /audit.', exec: 'Measures the pay gap a company can’t explain: −5.4 pts for women.' }, tags: 'ML · Fairness', url: 'https://github.com/rcacarie-png/Pay-Equity-Audit' },
  { title: 'Taxi-Demand MLOps', desc: { eng: 'DVC, MLflow registry, drift monitor, retrain + rollback. −46% error.', exec: 'A forecast that watches itself and retrains when reality shifts.' }, tags: 'MLOps' },
  { title: 'AI Masterclass', desc: { eng: '3D talk, 18 live demos, ends on a live Mistral Small call.', exec: 'How an LLM works, explained to a non-technical audience.' }, tags: 'Teaching · three.js' },
  { title: 'Customs-Code Matcher', desc: { eng: 'Exact + fuzzy matching with AUTO / REVIEW thresholds, at Club Med.', exec: 'A tool supply-chain staff maintain themselves.' }, tags: 'Python · Streamlit' },
  { title: 'Client-side PII Anonymiser', desc: { eng: 'Consistent tokens for e-mails, IBANs, cards, phones, run on-site.', exec: 'Only anonymous data ever left the client’s computer.' }, tags: 'Privacy' },
  { title: 'Live Lead Marketplace', desc: { eng: 'Hackathon: WebSocket auction, FastAPI, spaCy chosen over an LLM.', exec: 'We picked the simpler, auditable model, and said why.' }, tags: 'Hackathon' },
  { title: 'VoixEnTexte', desc: { eng: 'Local live transcription: Whisper on MLX, two-pass confirmation.', exec: 'Speech-to-text that never sends audio to the cloud.' }, tags: 'On-device' },
]

export type Step = { n: string; title: string; text: string; proof: string }
export const method: Step[] = [
  { n: '01', title: 'Discover', text: 'Start from the irritant, never from the tech.', proof: '350+ use cases mapped with clients' },
  { n: '02', title: 'Quantify', text: 'Put a number on it before building. Demonstrated and potential, never mixed.', proof: '€32k/yr demonstrated in a 4-week pilot' },
  { n: '03', title: 'Prototype', text: 'Make it clickable in days, with the client’s real rules.', proof: 'Order-desk prototype in 3 weeks' },
  { n: '04', title: 'Evaluate', text: 'Golden sets before opinions. Freeze the test, run it once.', proof: '93% vs 28% for the bare model' },
  { n: '05', title: 'Harden', text: 'Deterministic where possible, agentic where needed.', proof: '~85% of records never cost a token' },
  { n: '06', title: 'Adopt', text: 'Train, hand over, read out to leadership.', proof: 'Trainings, playbooks, ROI read-outs' },
]

export type Xp = { when: string; now?: boolean; role: string; org: string; where: string; points: Dual[] }
export const xp: Xp[] = [
  {
    when: '2026 — now',
    now: true,
    role: 'Forward Deployed AI Engineer',
    org: 'Idoption',
    where: 'Paris · work-study',
    points: [
      { eng: '<b>Agents on client data</b>: Dust, MCP, Microsoft Graph, React/TS, Python', exec: '<b>AI agents in production</b> at mid-size companies' },
      { eng: '<b>n8n referent</b>, per-agent ROI models, use-case inventory app', exec: '<b>Workshops, trainings and ROI read-outs</b> for leadership' },
    ],
  },
  {
    when: '2025 — 2026',
    role: 'Data Quality & Automation Apprentice',
    org: 'Club Med',
    where: 'Europe & Africa supply chain',
    points: [
      { eng: '<b>62,000 F&B items</b> cleaned with a Python semantic-matching pipeline', exec: '<b>62,000 product records</b> made reliable, worldwide' },
      { eng: '<b>Power BI, Power Automate, Copilot agents</b>, customs-code matcher', exec: '<b>Dashboards, alerts and tools</b> the business maintains itself' },
    ],
  },
  { when: '2025', role: 'Financial & Strategic Data Analyst Intern', org: 'Havas Commerce', where: 'Internship', points: [] },
  { when: '2024', role: 'Management Assistant Intern', org: 'BNP Paribas Banque Privée', where: 'Rhône-Alpes centre', points: [] },
  {
    when: 'Before data',
    role: 'Four years on the restaurant floor',
    org: 'Hospitality, incl. Hôtel du Cap-Eden-Roc',
    where: 'Guest-facing service',
    points: [{ eng: 'Where I learned a tool is only worth something if the team adopts it.', exec: 'Where I learned a tool is only worth something if the team adopts it.' }],
  },
]

export const toolRows: string[][] = [
  ['Mistral', 'LangGraph', 'RAG', 'Agents', 'MCP', 'Evaluation', 'LLM-as-judge', 'Dust', 'n8n', 'Claude', 'Gemini', 'Whisper', 'FAISS', 'Langfuse'],
  ['Python', 'FastAPI', 'TypeScript', 'React', 'Next.js', 'Flutter', 'Docker', 'GCP', 'Snowflake', 'dbt', 'Terraform', 'MLflow', 'DVC', 'PyTorch'],
]

export const education = [
  {
    when: '2025 — 2027',
    school: 'Albert School × Mines Paris-PSL',
    degree: 'MSc Data & AI for Business · work-study · in English',
    courses: [
      ['LLM Fundamentals', 'prompting, APIs, RAG, evals'],
      ['Generative AI', 'transformers, RLHF/DPO, agents'],
      ['Data Engineering & Cloud', 'GCP, Snowflake, dbt'],
      ['MLOps', 'MLflow, DVC, monitoring'],
      ['Machine & Deep Learning', 'ensembles, PyTorch'],
      ['AI Transformation Strategy', 'exco investment cases'],
      ['Data & AI for FP&A', 'forecasting, dashboards'],
      ['Albert Native', 'idea → MVP → investors'],
    ],
  },
  {
    when: '2020 — 2025',
    school: 'IAE Lyon · Vatel Lyon',
    degree: 'Bachelor in Economics & Management · Hospitality Management',
    courses: [
      ['Financial analysis', 'reading a business'],
      ['Management control', 'budgets, KPIs'],
      ['Statistics', 'data analysis'],
      ['Hospitality', 'service, guests, teams'],
    ],
  },
]

export const about = [
  'I sit between the people who build AI and the people who have to live with it.',
  'Restaurant floor, then economics, then data and AI at Albert School × Mines Paris-PSL. I’ve been the end user, the analyst and the engineer, which is why translating comes easily. Today I run workshops in the morning and ship agents in the afternoon.',
]

export const facts = [
  ['Based in', 'Paris, France'],
  ['Languages', 'French · English (TOEIC 940)'],
  ['Certification', 'Claude Certified Architect – Foundations'],
  ['Studies', 'MSc Data & AI · Albert × Mines'],
]

export const why = [
  {
    k: 'Sovereignty',
    h: '“Where does our data go?” shapes every design.',
    p: 'In my pilots, no price, stock or customer data reaches an agent. Open weights and deployments on the client’s terms solve that at the root.',
  },
  {
    k: 'Already on Mistral',
    h: 'I’ve shipped on your models.',
    p: 'The Hubble agent runs on Mistral Small 4 and mistral-embed. My masterclass demo calls Mistral Small live.',
  },
  {
    k: 'The job I already do',
    h: 'Forward deployed, at the source.',
    p: 'I already live between the client and the code. At Mistral, every client lesson flows back to the people who build the models.',
  },
]

/* =====================================================================
   v3 · "Front of house for AI"
   ===================================================================== */

export const intro: Dual = {
  eng: 'I spent four years on a restaurant floor before I wrote a line of Python. Same job today: listen to the guest, talk to the kitchen, make sure the dish lands. The kitchen is now LLMs, RAG and data pipelines.',
  exec: 'I spent four years on a restaurant floor before I wrote a line of Python. Same job today: understand what your teams need, get it built, and make sure people actually use it.',
}

// tile colours for the menu grid (flat, product-shot style)
export const tile: Record<string, { bg: string; ink: string }> = {
  hubble: { bg: '#1f2a44', ink: '#f1eee6' },
  marketplace: { bg: '#a9c8e8', ink: '#151515' },
  datathlon: { bg: '#c9cff5', ink: '#151515' },
  foodylog: { bg: '#b9c98a', ink: '#151515' },
  lego: { bg: '#e2462f', ink: '#f1eee6' },
}

export type Course = { n: string; verb: string; title: string; text: string; proof: string }
export const service: Course[] = [
  { n: '01', verb: 'Take the order', title: 'Discover', text: 'Sit with the people who do the work. Start from the irritant, never from the tech.', proof: '350+ use cases mapped with clients' },
  { n: '02', verb: 'Price it', title: 'Quantify', text: 'Put a number on it before cooking. Demonstrated and potential, never mixed.', proof: '€32k/yr demonstrated in a 4-week pilot' },
  { n: '03', verb: 'Fire', title: 'Prototype', text: 'Something they can click within days, with their real rules.', proof: 'Order desk prototype in 3 weeks' },
  { n: '04', verb: 'Taste', title: 'Evaluate', text: 'Golden sets before opinions. Freeze the test, run it once.', proof: '93% vs 28% for the bare model' },
  { n: '05', verb: 'Plate', title: 'Harden', text: 'Deterministic where possible, agentic where needed. Tests, guardrails, cost per call.', proof: '~85% of records never cost a token' },
  { n: '06', verb: 'Check the table', title: 'Adopt', text: 'Train, hand over, come back. A tool nobody uses is a dish sent back.', proof: 'Trainings and ROI read-outs for leadership' },
]

export type Hobby = { k: string; title: string; line: string; color: string; icon: 'kettlebell' | 'ball' | 'mic' | 'buzzer' }
export const hobbies: Hobby[] = [
  { k: 'Training', title: 'CrossFit & lifting', line: 'Show up, log it, add a little weight next time. Iteration, but with chalk.', color: '#f2c14e', icon: 'kettlebell' },
  { k: 'Team sport', title: 'Volleyball', line: 'Nobody scores alone. The set matters as much as the spike.', color: '#a9c8e8', icon: 'ball' },
  { k: 'Daily input', title: 'DataGen podcast', line: 'One episode a day on how French companies really do data.', color: '#b9c98a', icon: 'mic' },
  { k: 'Guilty pleasure', title: 'Questions pour un champion', line: 'A true fan of the show. So, naturally, there is a quiz below.', color: '#e2462f', icon: 'buzzer' },
]

export type Q = { q: string; options: string[]; a: number; fact: string }
export const quiz: Q[] = [
  { q: 'Before data, Robin spent four years…', options: ['in a bank', 'on a restaurant floor', 'in a start-up', 'on a boat'], a: 1, fact: 'Including a summer at the Hôtel du Cap-Eden-Roc.' },
  { q: 'Which model powers his Hubble agent?', options: ['GPT-4o', 'Llama 3', 'Mistral Small 4', 'Gemini'], a: 2, fact: 'With mistral-embed for retrieval.' },
  { q: 'On a frozen test set, the agent was right…', options: ['45%', '72%', '93%', '100%'], a: 2, fact: 'The bare model alone: 28%.' },
  { q: 'Checking a product record now takes…', options: ['10 min', '5 min', '2 min', '10 s'], a: 2, fact: 'Down from 10 minutes, with a human approving every fix.' },
]
