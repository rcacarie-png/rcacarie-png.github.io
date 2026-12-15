// All copy lives here. Every figure comes from Robin's own repos, reports and
// validated proof library. Client names are anonymised; no prices are shown.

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
    eng: 'Agents, RAG, evals and data pipelines, shipped inside real companies, on their own data.',
    exec: 'I find where AI pays off in your teams, build it in weeks, and prove the gain before you scale it.',
  },
  workIntro: {
    eng: 'Systems I designed, built and measured: golden sets, traces, tests, cost per call. Numbers come from the repos, not from memory.',
    exec: 'Each project starts from a real problem and ends with a decision someone can take. The numbers are measured, not promised.',
  },
  fieldIntro: {
    eng: 'At Idoption I build agents and tools inside client companies (Dust, n8n, MCP, Microsoft Graph, custom TypeScript and Python apps) and harden them for real data. Clients are anonymised.',
    exec: 'At Idoption I run 4-week AI pilots with business teams: workshops, training, agents in production, then an ROI read-out for leadership. Clients are anonymised, gains are measured.',
  },
}

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }
export const stats: { eng: Stat[]; exec: Stat[] } = {
  eng: [
    { value: 93, suffix: '%', label: 'correct answers from my team’s Mistral-powered agent on a frozen test set (28% for the bare model)' },
    { value: 17, suffix: '/17', label: 'injected failures handled: timeouts, bad JSON, unknown tools, prompt injection' },
    { value: 1460, label: 'automated tests behind a product-data agent system built for a client’s 17,500-item catalogue' },
    { value: 0.0011, prefix: '$', decimals: 4, label: 'per question, 2.5 s mean latency. Cost is a design constraint, not an afterthought' },
  ],
  exec: [
    { value: 32, prefix: '€', suffix: 'k', label: 'yearly gains demonstrated in a 4-week pilot at a B2B food distributor (3 use cases)' },
    { value: 5, suffix: '×', label: 'faster product-record processing: 2 minutes per item instead of 10' },
    { value: 355, label: 'AI use cases mapped across 13 client companies in the inventory tool I built' },
    { value: 18, suffix: '×', label: 'faster monthly quality analysis at a food manufacturer: 3 hours down to under 10 minutes' },
  ],
}

export type FieldItem = {
  size: 'xl' | 'l' | 'm'
  kicker: string
  title: string
  text: Dual
  numbers?: { v: string; l: string }[]
  tags: string[]
  link?: Link
}

export const field: FieldItem[] = [
  {
    size: 'xl',
    kicker: 'B2B food distributor · 4 entities · 4-week pilot',
    title: 'From kick-off to ROI read-out in four weeks.',
    text: {
      eng: 'Co-ran use-case hackathons and the advanced training (MCP, Skills, multi-agent orchestration), then built two of the pilot’s tools myself. I owned the client interface and the decision log, and co-built the per-agent ROI model presented to leadership.',
      exec: 'Four weeks, four use cases, 20 people impacted. I was the client’s day-to-day contact: workshops, training, decisions, then the ROI read-out. We kept demonstrated gains separate from potential ones, so leadership could decide on facts.',
    },
    numbers: [
      { v: '€32k/yr', l: 'demonstrated, 3 use cases' },
      { v: '1:30 → 0:15', l: 'per procedure search' },
      { v: '½ day → 30 min', l: 'treasury analysis, 6 entities' },
      { v: '≈720 days/yr', l: 'freed, estimated incl. potential' },
    ],
    tags: ['Dust', 'Hackathons', 'Training', 'ROI model', 'Exec read-out'],
  },
  {
    size: 'l',
    kicker: 'Same client · product master data',
    title: 'AI proposes, humans decide.',
    text: {
      eng: 'Python runs every deterministic check; six agents only handle judgment calls. About 85% of ~17,500 records are filtered out before any model call ("will never cost a token"). Token budget measured per call, batching cuts input ÷6. ~1,460 green tests. Output: an Excel import a human validates for the ERP.',
      exec: 'Product records that took 10 minutes to check now take 2. The AI suggests fixes, a person approves them, and no price, stock or customer data ever leaves the company. Three dedicated screens: data manager, domain expert (voice dictation), admin.',
    },
    numbers: [
      { v: '10 → 2 min', l: 'per product record' },
      { v: '~85%', l: 'records never hit an LLM' },
    ],
    tags: ['Python', 'Dust agents', 'pytest', 'Human-in-the-loop'],
  },
  {
    size: 'l',
    kicker: 'Same client · orders arriving by e-mail',
    title: 'An order desk that shows its work.',
    text: {
      eng: 'Proof of concept in 3 weeks (68 commits): an agent sorts incoming order e-mails, the app renders the order as PDF next to the structured order, and hovering a value highlights its source (pdf.js + coordinate overlays). Business rules: customer habits, delivery plan, catalogue price. React/TS, Node/Express; Microsoft Graph planned for production.',
      exec: 'About 500 orders a day arrive by e-mail and are typed in by hand. The prototype reads them, checks them against each customer’s habits and price list, and puts the evidence next to every value, so staff validate instead of retype. Estimated potential: the biggest gain of the pilot.',
    },
    numbers: [
      { v: '~500/day', l: 'orders in scope' },
      { v: '3 weeks', l: 'to a working prototype' },
    ],
    tags: ['React', 'TypeScript', 'Node', 'pdf.js', 'Agents'],
  },
  {
    size: 'm',
    kicker: 'Food manufacturer · 500+ employees',
    title: 'Turning 73 meetings into one ROI case.',
    text: {
      eng: 'Consolidated a 3-month pilot (73 meetings, 8 business units) into a per-agent ROI model and a use-case matrix (impact × priority), separating demonstrated, partial and potential gains.',
      exec: 'Monthly quality analysis went from 3 hours to under 10 minutes. Sales mailings from 20 to 5 minutes. Tender studies from about a week to half a day (partial). I built the read-out leadership used to decide what comes next.',
    },
    numbers: [{ v: '3 h → 10 min', l: 'monthly quality analysis' }],
    tags: ['ROI', 'Diagnostic', 'Restitution'],
  },
  {
    size: 'm',
    kicker: 'Idoption · internal product',
    title: 'The AI use-case inventory.',
    text: {
      eng: 'Next.js 15 + TanStack Table reading a SharePoint list through Microsoft Graph (Entra app, Sites.Selected), fed by a Dust agent and a custom Claude skill, deployed on Railway. A second, anonymised public version with a publish lock.',
      exec: 'Every use case we identify with clients now lives in one searchable place: 355 cases across 13 companies, reusable from one client to the next. The public version doubles as a sales asset.',
    },
    numbers: [{ v: '355', l: 'use cases, 13 companies' }],
    tags: ['Next.js', 'MS Graph', 'Railway'],
    link: { label: 'Public version', url: 'https://idoption-cas-usage-public-site.up.railway.app' },
  },
  {
    size: 'm',
    kicker: 'Idoption · sales ops · n8n referent',
    title: 'Zero no-shows, zero unsupervised e-mails.',
    text: {
      eng: 'n8n orchestration (9 steps: confirm, remind, day-before check, SMS, digest, outcome, reschedule on real free slots, weekly KPI). A Dust agent on Claude drafts into Outlook, CRM is read-only, Slack for alerts. Tested end to end.',
      exec: 'Missed demos cost pipeline. This workflow confirms, reminds and reschedules prospects automatically, but no e-mail leaves without a human reading it first.',
    },
    tags: ['n8n', 'Dust', 'Odoo', 'Slack'],
  },
  {
    size: 'm',
    kicker: 'Idoption · delivery',
    title: 'Six agents that write the meeting notes.',
    text: {
      eng: 'One agent per meeting type (kick-off, hackathon, diagnostic, ROI, read-out, open desk): call transcript in, Gmail draft out, never sent automatically, uncertain facts flagged, attendees checked read-only against the calendar.',
      exec: 'Every client meeting produces a clean follow-up e-mail within minutes. The consultant reviews and sends it. Nothing goes out unchecked.',
    },
    tags: ['Dust', 'YAML agents', 'Guardrails'],
  },
  {
    size: 'm',
    kicker: 'Idoption · operations',
    title: '762 meetings → 23 playbooks.',
    text: {
      eng: 'Co-led the process map: mined 762 recorded meetings (365 read in full) into 23 mission types and 76 playbooks, explicitly splitting deterministic workflow steps from agentic ones.',
      exec: 'How we actually deliver, written down from what we really do in front of clients, so every new consultant runs a mission the same proven way.',
    },
    tags: ['Process design', 'Knowledge'],
  },
]

export type Project = {
  id: string
  index: string
  title: string
  sub: string
  context: string
  year: string
  team: string
  role: string
  body: Dual
  bullets: Dual[]
  metrics: { v: string; l: string }[]
  stack: string[]
  flow: { t: string; d: string }[]
  links: Link[]
}

export const projects: Project[] = [
  {
    id: 'hubble',
    index: '01',
    title: 'Hubble Agent',
    sub: 'A LangGraph agent on Mistral Small 4 that knows when to say “I don’t know”.',
    context: 'Generative AI I · Albert School',
    year: '2026',
    team: 'Team of 4',
    role: 'Deterministic tools, tracing, CI, live demo',
    body: {
      eng: 'Questions that need documents, database facts and computation at once. The agent routes between hybrid retrieval over 497 scraped ESA/Hubble releases, the SIMBAD API and deterministic astropy tools, cites its sources and abstains when the evidence is missing. Evaluated on 60 human-checked golden questions with a test split frozen early and run once.',
      exec: 'A research assistant that combines documents, a live scientific database and calculations, shows its sources, and refuses to guess. On questions it had never seen, it was right 93% of the time, against 28% for the bare model, for about a tenth of a cent per answer.',
    },
    bullets: [
      { eng: 'Mistral Small 4 + mistral-embed; FAISS + BM25 fused with Reciprocal Rank Fusion, 3 chunkings × 3 retrievers compared on MRR/nDCG', exec: 'Built on Mistral models end to end' },
      { eng: 'LLM-as-judge audited: Mistral vs Claude judges, position-bias flip rate and self-enhancement measured', exec: 'We checked the checker: two independent AI judges, biases measured' },
      { eng: 'I built the astro_calc and sky_visibility tools (14 unit tests), the cost/latency tracer, CI, and ran the live demo', exec: 'I built the calculation tools and the cost tracking, and gave the live demo' },
    ],
    metrics: [
      { v: '93%', l: 'correct on frozen test' },
      { v: '100%', l: 'abstention accuracy' },
      { v: '$0.0011', l: 'per question' },
      { v: '17/17', l: 'failures handled' },
    ],
    stack: ['Mistral Small 4', 'mistral-embed', 'LangGraph', 'FAISS', 'BM25', 'astropy', 'pytest', 'uv', 'GitHub Actions'],
    flow: [
      { t: 'Question', d: 'routed by a LangGraph agent, 8-step cap' },
      { t: '7 tools', d: 'hybrid RAG · SIMBAD API · astropy calculators' },
      { t: 'Validation', d: 'JSON schemas, retries, injection defences' },
      { t: 'Grounded answer', d: 'cited sources, or an explicit abstention' },
      { t: 'Eval & traces', d: 'golden set, judge audit, $ and ms per call' },
    ],
    links: [{ label: 'Live 3D pitch', url: 'https://hubble-pitch.vercel.app' }],
  },
  {
    id: 'marketplace',
    index: '02',
    title: 'Help-Centre RAG',
    sub: 'Guardrails that took a prompt-injection attack from 14/15 to 0/15.',
    context: 'LLM Fundamentals · Albert School',
    year: '2026',
    team: 'Team of 5',
    role: 'Built the RAG, router and extractor',
    body: {
      eng: 'Customer questions for an EU marketplace, answered only from 6 policy PDFs, with citations, an explicit “I don’t know”, and seller pages treated as untrusted input. Sentence-level chunks, multilingual-e5 embeddings, exact FAISS top-3, Pydantic-validated structured output with re-prompts, and code-level checks that every citation is a retrieved passage.',
      exec: 'A support assistant that only answers from official policy, cites it, and cannot be tricked by a fake seller page. We compared three prompting strategies and recommended the cheapest one with zero errors: about $2 per thousand questions.',
    },
    bullets: [
      { eng: 'Closed-book: 8/10 wrong. With retrieval: 0/10 wrong', exec: 'Without the documents the model was wrong 8 times out of 10; with them, never' },
      { eng: 'Long context rejected on cost: ~16.5k tokens, 8× the RAG cost', exec: 'We chose the option 8× cheaper than “just paste everything”' },
      { eng: 'Sibling ticket extractor: order, amount and carrier 100% correct on 30 cases', exec: 'Also built: a ticket reader that fills case records with no errors on 30 tests' },
    ],
    metrics: [
      { v: '0/15', l: 'injections succeeded' },
      { v: '0', l: 'errors, few-shot, 3 runs' },
      { v: '$2.25', l: 'per 1,000 questions' },
      { v: '$1.59', l: 'whole study cost' },
    ],
    stack: ['Python', 'Claude Haiku 4.5', 'multilingual-e5', 'FAISS', 'Pydantic', 'pytest'],
    flow: [
      { t: 'Policy PDFs', d: '60 sentence-level passages, ≤300 tokens' },
      { t: 'Retrieve', d: 'exact FAISS search, top 3' },
      { t: 'Generate', d: 'structured output: answer · answerable · citations' },
      { t: 'Verify in code', d: 'citations ⊂ retrieved, no links or phone numbers out' },
      { t: 'Evaluate', d: '30 q × 3 strategies × 3 runs, bias-controlled judge' },
    ],
    links: [],
  },
  {
    id: 'datathlon',
    index: '03',
    title: 'Retail Data Platform',
    sub: 'GCP + Snowflake + dbt, with incidents rehearsed live on the real stack.',
    context: 'Data Engineering & Cloud · Datathlon',
    year: '2026',
    team: 'Team of 3',
    role: 'Owned transformation, orchestration & cost',
    body: {
      eng: 'Web-shop Postgres, till and stock files and weather/holiday APIs land in GCS, then Snowflake bronze via MERGE/COPY INTO. dbt builds silver, quarantine and gold with 77 tests. A Cloud Run job fires at 05:30 from Cloud Scheduler, Snowflake Tasks at 06:00, failures e-mail the team. Terraform for everything, PII masking, showback and budgets.',
      exec: 'Two decisions a retailer makes every morning: which promotions to push, and which stores to restock before they run out. The platform answers both by 6 a.m., catches bad data before it reaches a dashboard, and runs for about $3 a month.',
    },
    bullets: [
      { eng: 'Live incident: 104 bad till lines, 19.2% quarantined, 0 unaccounted', exec: 'Bad data was isolated live in front of the jury, nothing lost' },
      { eng: 'FinOps: Streamlit app burned as much compute as the whole pipeline → 5-min sleep timeout', exec: 'Found that the dashboard cost as much as the pipeline, and fixed it' },
      { eng: 'I owned dbt models, quarantine rules, Tasks, Cloud Run, retries, alerts and the GCP budget', exec: 'I owned the daily engine and the cloud bill' },
    ],
    metrics: [
      { v: '77', l: 'dbt tests' },
      { v: '0', l: 'lines lost in incident' },
      { v: '~$3.30', l: 'per month to run' },
      { v: '40 s', l: 'per scheduled run' },
    ],
    stack: ['GCP', 'Cloud Run', 'Snowflake', 'dbt', 'Terraform', 'Streamlit', 'SQL'],
    flow: [
      { t: 'Sources', d: 'Cloud SQL · files · weather & holiday APIs' },
      { t: 'Land', d: 'GCS europe-west3 → Snowflake BRONZE' },
      { t: 'Transform', d: 'dbt SILVER · QUARANTINE · GOLD, 77 tests' },
      { t: 'Orchestrate', d: 'Scheduler 05:30 → Cloud Run → Tasks 06:00' },
      { t: 'Serve', d: 'Streamlit in Snowflake, read-only analyst role' },
    ],
    links: [],
  },
  {
    id: 'foodylog',
    index: '04',
    title: 'FoodyLog',
    sub: 'Snap your fridge, get an inventory. Models picked by benchmark, not by hype.',
    context: 'Albert Native · idea → MVP in 8 weeks',
    year: '2026',
    team: 'Team of 4',
    role: 'Owner of the AI layer',
    body: {
      eng: 'Flutter app + FastAPI backend calling Gemini Flash-Lite for vision and recipes, with model fallback. We benchmarked 4 vision models on 40 annotated photos before choosing. Expiry dates come from USDA FoodKeeper data, not the LLM; rule-based checks cover 162 foods, allergens and diets. Docker image on Render (Frankfurt), auto-deploy.',
      exec: 'A photo of the fridge becomes a food inventory, “eat-first” suggestions, recipes and a shopping list. Anything safety-related (expiry, allergens) is handled by rules and reference data, never guessed by the AI. Estimated cost: about €0.10 per active user per month. Investor demo day: December 2026.',
    },
    bullets: [
      { eng: 'Gemini 64% precision / 76% recall vs OWLv2 39/51, Florence-2 64/30, Qwen3-VL-4B 31/56', exec: 'We tested four AI models on our own photos and picked the best' },
      { eng: 'Deterministic layer for food safety; the LLM never decides an expiry date', exec: 'The AI never decides what is safe to eat' },
    ],
    metrics: [
      { v: '4', l: 'vision models benchmarked' },
      { v: '162', l: 'foods with rule checks' },
      { v: '~€0.10', l: 'per user / month' },
    ],
    stack: ['Flutter', 'FastAPI', 'Gemini', 'Docker', 'Render'],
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
    sub: 'Asking an executive committee for €120M, released gate by gate.',
    context: 'AI Transformation Strategies · Exco pitch',
    year: '2026',
    team: 'Team of 5',
    role: 'Team pitch to an exec jury',
    body: {
      eng: 'An AI strategy for the LEGO Group built from public data (2025 annual report). Portfolio sized by value at stake, scenario NPVs, IRR against hurdle, and a cost-of-inaction baseline. Delivered as a custom interactive three.js presentation plus a PDF deck.',
      exec: 'Diagnosis: governance, not technology, is the bottleneck. The ask: €120M over 3 years, released only if dated gates at month 12 and 24 are met, with kill criteria. Four sequenced use cases, €90M/yr of value by year 3, payback at month 31. Format: a 10-minute pitch, then 10 minutes of exco questions.',
    },
    bullets: [
      { eng: 'Expected value +€9M vs −€40M for doing nothing; downside/base/upside NPVs −30/+10/+45', exec: 'Doing nothing was shown to be the most expensive option' },
      { eng: 'Hub-and-spoke operating model, 60/40 internal/external talent, risk register (AI Act, children’s data)', exec: 'Who owns AI, who builds it, and what could go wrong, with owners and dates' },
    ],
    metrics: [
      { v: '29%', l: 'IRR vs 13% hurdle' },
      { v: '€120M', l: 'gated over 3 years' },
      { v: 'M31', l: 'payback' },
    ],
    stack: ['Business case', 'NPV / IRR', 'Operating model', 'three.js', 'React'],
    flow: [
      { t: 'Diagnose', d: 'readiness & governance gaps' },
      { t: 'Prioritise', d: '60-30-10 use-case portfolio' },
      { t: 'Size', d: 'scenarios, IRR, cost of inaction' },
      { t: 'Gate', d: 'M12 & M24 go/no-go, kill criteria' },
    ],
    links: [],
  },
]

export type Mini = { title: string; desc: Dual; tags: string; url?: string; year: string }
export const more: Mini[] = [
  {
    title: 'Master Learner',
    year: '2026',
    desc: {
      eng: 'Scheduled agent pipeline turning lecture transcripts into notes and 1,414 exam questions with spaced repetition. Validation gates (anti length-bias, KaTeX) before publish. Next.js 16, Supabase.',
      exec: 'A study platform my classmates use: every evening, AI turns the day’s lectures into notes and quizzes, checked before anyone sees them.',
    },
    tags: 'Agents · Next.js · Supabase',
    url: 'https://master-learner.vercel.app',
  },
  {
    title: 'Pay-Equity Audit',
    year: '2026',
    desc: {
      eng: 'Reference pay model without protected attributes or proxies: LightGBM + Optuna, isotonic calibration (ECE 0.135 → 0.009), SHAP, bootstrap CIs, FastAPI /audit service. AUC 0.893.',
      exec: 'A regulator-style audit that measures the pay gap a company cannot explain by job factors: −5.4 points for women, with confidence intervals.',
    },
    tags: 'ML · Fairness · FastAPI',
    url: 'https://github.com/rcacarie-png/Pay-Equity-Audit',
  },
  {
    title: 'Taxi-Demand MLOps',
    year: '2026',
    desc: {
      eng: '1M rows, 261 zones. DVC, MLflow registry with champion alias, FastAPI, WAPE drift monitor, retrain + rollback. MAE 5.00 vs 9.30 baseline (−46%). I owned training & registry.',
      exec: 'A forecasting model that watches itself: when reality drifts (we simulated COVID), it alerts, retrains, and can roll back safely.',
    },
    tags: 'MLOps · MLflow · DVC',
  },
  {
    title: 'AI Masterclass',
    year: '2026',
    desc: {
      eng: 'Zoomable 3D talk (Vite, three.js, GSAP): ~50 slides, 18 interactive demos of tokens, attention, embeddings, temperature, an agent loop, and a live call to Mistral Small.',
      exec: 'How an LLM really works, explained to a non-technical audience with 18 hands-on demos. No jargon left unexplained.',
    },
    tags: 'Teaching · three.js',
  },
  {
    title: 'Customs-Code Matcher',
    year: '2026',
    desc: {
      eng: 'Streamlit tool assigning HS codes: exact match, then rapidfuzz with AUTO / REVIEW / NOT_FOUND thresholds over a 148k-line tariff scrape. Shipped with a maintenance guide for non-technical staff.',
      exec: 'Built at Club Med for supply-chain staff: codes found automatically when sure, flagged for review when not, maintained by the business itself.',
    },
    tags: 'Python · Streamlit · Fuzzy matching',
  },
  {
    title: 'Live Student-Lead Marketplace',
    year: '2026',
    desc: {
      eng: 'Hackathon (L’Étudiant × Albert School): real-time auction over WebSocket, FastAPI on Render, Firebase, BigQuery, spaCy scoring chosen over an LLM for cost, GDPR and auditability. k-anonymity ≥ 50.',
      exec: 'A B2B data product built in a hackathon, where we chose the simpler, auditable model over an LLM, and said why.',
    },
    tags: 'FastAPI · WebSocket · GDPR',
  },
  {
    title: 'Client-side PII Anonymiser',
    year: '2026',
    desc: {
      eng: 'Dependency-free Python run on the client’s machine: consistent tokens for e-mails, IBANs, cards (Luhn), phones, addresses and signatures, before any data leaves for an e-mail triage project.',
      exec: 'Before building an e-mail triage AI for an SME, the data was anonymised on their own computer. Only anonymous data ever left.',
    },
    tags: 'Python · Privacy',
  },
  {
    title: 'VoixEnTexte',
    year: '2026',
    desc: {
      eng: '100% local live transcription: Whisper large-v3-turbo on MLX + Silero VAD; a word is confirmed only when two passes agree. FR/EN auto-detect.',
      exec: 'Live speech-to-text that never sends audio to the cloud.',
    },
    tags: 'On-device · Whisper · MLX',
  },
  {
    title: 'dbt in Snowflake + Terraform',
    year: '2026',
    desc: {
      eng: 'Bronze → gold, 18 tests, deployed as a Snowflake DBT PROJECT on a task; Airflow DAG; Terraform with a CI plan on each PR.',
      exec: 'A small, fully automated data platform, infrastructure written as code.',
    },
    tags: 'dbt · Snowflake · Terraform',
    url: 'https://github.com/rcacarie-png/redgrave-platform',
  },
]

export type Step = { n: string; title: string; text: string; proof: string }
export const method: Step[] = [
  { n: '01', title: 'Discover', text: 'Start from the irritant, never from the tech. Use-case hackathons with the people who do the work.', proof: '355 use cases mapped across 13 companies' },
  { n: '02', title: 'Quantify', text: 'Put a number on it before building, and keep demonstrated and potential gains in separate columns.', proof: '€32k/yr demonstrated in a 4-week pilot, potential always labelled' },
  { n: '03', title: 'Prototype', text: 'Make it tangible in days, with the client’s real business rules, so people react to something they can click.', proof: 'Order-desk prototype: 68 commits in 3 weeks' },
  { n: '04', title: 'Evaluate', text: 'Golden sets before opinions. Freeze the test set, run it once, audit the judge.', proof: '93% on a frozen test vs 28% for the bare model' },
  { n: '05', title: 'Harden', text: 'Deterministic where possible, agentic where needed. Tests, guardrails, cost per call.', proof: '~85% of records never cost a token · 0/15 injections' },
  { n: '06', title: 'Adopt', text: 'Train the team, hand over cleanly, read out results to leadership. Adoption is the real launch.', proof: 'Trainings, playbooks and ROI read-outs for exec teams' },
]

export type Xp = { when: string; now?: boolean; role: string; org: string; where: string; points: Dual[] }
export const xp: Xp[] = [
  {
    when: '2026 — now',
    now: true,
    role: 'Forward Deployed AI Engineer',
    org: 'Idoption',
    where: 'Paris · work-study · AI integrator (Dust, Microsoft, OpenAI, Anthropic partner)',
    points: [
      { eng: '<b>Build agents on client data</b>: Dust, MCP, Microsoft Graph, custom React/TS and Python apps', exec: '<b>Put AI agents in production</b> at mid-size companies, on their own data' },
      { eng: '<b>Hardened tools</b>: 1,460-test product-data system, order-desk prototype in 3 weeks', exec: '<b>Measured gains</b>: product records 5× faster, monthly analysis from 3 h to 10 min' },
      { eng: '<b>n8n referent</b>: internal automations with human-in-the-loop by design', exec: '<b>Run workshops and trainings</b> (hackathons, advanced training) for business teams' },
      { eng: '<b>Per-agent ROI models</b> and use-case inventory app (Next.js, Graph, Railway)', exec: '<b>Present ROI read-outs</b> to leadership to decide go / no-go' },
    ],
  },
  {
    when: '2025 — 2026',
    role: 'Data Quality & Automation Apprentice',
    org: 'Club Med',
    where: 'Europe & Africa supply chain · work-study',
    points: [
      { eng: '<b>62,000 F&B items</b> cleaned with a Python semantic-matching pipeline', exec: '<b>Made 62,000 product records reliable</b>, worldwide scope' },
      { eng: '<b>Customs-code matcher</b> (Streamlit, rapidfuzz) with handover guide', exec: '<b>Gave the customs team a tool they maintain themselves</b>' },
      { eng: '<b>Power BI, Power Automate, Copilot agents, Power Apps</b>', exec: '<b>Dashboards and alerts</b> for procurement and supply chain' },
      { eng: '<b>Data dictionaries & data life-cycle procedure</b> for AI readiness', exec: '<b>Wrote the rules</b> that make data usable for AI' },
    ],
  },
  {
    when: 'Jun — Jul 2025',
    role: 'Financial & Strategic Data Analyst Intern',
    org: 'Havas Commerce',
    where: 'Internship',
    points: [],
  },
  {
    when: 'Jun — Jul 2024',
    role: 'Management Assistant Intern',
    org: 'BNP Paribas Banque Privée',
    where: 'Rhône-Alpes centre',
    points: [],
  },
  {
    when: 'Before data',
    role: 'Four years on the restaurant floor',
    org: 'Hospitality, incl. Hôtel du Cap-Eden-Roc',
    where: 'Guest-facing service',
    points: [
      { eng: 'Where I learned that a tool is only worth something if the team adopts it.', exec: 'Where I learned that a tool is only worth something if the team adopts it.' },
    ],
  },
]

export const toolRows: string[][] = [
  ['Mistral', 'LangGraph', 'RAG', 'Agents', 'MCP', 'Evaluation', 'LLM-as-judge', 'Structured outputs', 'Dust', 'n8n', 'Claude', 'Gemini', 'Whisper', 'FAISS', 'Langfuse'],
  ['Python', 'FastAPI', 'TypeScript', 'React', 'Next.js', 'Node', 'Docker', 'GCP', 'Snowflake', 'dbt', 'Terraform', 'MLflow', 'DVC', 'GitHub Actions', 'Supabase', 'PyTorch'],
]
export const toolGroups = [
  { h: 'GenAI', p: 'Agents & tool use, hybrid RAG, structured outputs, guardrails, prompt-injection tests, golden sets, LLM-as-judge audits, cost & latency tracing.' },
  { h: 'Software', p: 'Python, FastAPI, TypeScript, React / Next.js, Node, Flutter. Tests first, CI on every push, Docker everywhere.' },
  { h: 'Data & MLOps', p: 'GCP, Snowflake, dbt, Terraform, Airflow, MLflow, DVC, scikit-learn, LightGBM, PyTorch, monitoring and drift.' },
  { h: 'Business', p: 'Use-case discovery, ROI models, business cases (NPV / IRR), workshops, trainings, exec read-outs, FP&A.' },
]

export const education = [
  {
    when: '2025 — 2027',
    school: 'Albert School × Mines Paris-PSL',
    degree: 'MSc Data & AI for Business · work-study · taught in English',
    courses: [
      ['LLM Fundamentals', 'prompting, APIs, RAG, evals'],
      ['Generative AI', 'transformers, scaling laws, RLHF/DPO, agents'],
      ['Data Engineering & Cloud', 'GCP, Snowflake, dbt, Terraform'],
      ['MLOps', 'MLflow, DVC, CI, monitoring'],
      ['Supervised Learning', 'ensembles, calibration, SHAP'],
      ['Deep Learning', 'PyTorch, CNNs, ResNets'],
      ['AI Transformation Strategy', 'exco-level investment cases'],
      ['Data & AI for FP&A', 'forecasting, exec dashboards'],
      ['Albert Native', 'idea → MVP → investors'],
      ['M1 foundations', 'Python, maths, ML, scraping, project management'],
    ],
  },
  {
    when: '2020 — 2025',
    school: 'IAE Lyon · Vatel Lyon',
    degree: 'Bachelor in Economics & Management · Bachelor in Hospitality Management',
    courses: [
      ['Financial analysis', 'reading a business'],
      ['Management control', 'budgets, KPIs'],
      ['Statistics', 'data analysis'],
      ['Hospitality', 'service, guests, teams'],
    ],
  },
]

export const about = [
  'I’m the person who sits between the people who build AI and the people who have to live with it.',
  'I started on the restaurant floor, studied economics, then moved into data and AI at Albert School × Mines Paris-PSL. That path is why I translate easily: I’ve been the end user, the business analyst and the engineer.',
  'Today I’m a Forward Deployed AI Engineer at Idoption. I run workshops with business teams in the morning and write TypeScript, Python and agents in the afternoon. I like hard constraints: real data, real users, a budget, and a deadline.',
]

export const facts = [
  ['Based in', 'Paris, France'],
  ['Languages', 'French (native) · English (professional)'],
  ['Certification', 'Claude Certified Architect – Foundations'],
  ['English test', 'TOEIC 940 / 990'],
]

export const why = [
  {
    k: 'Sovereignty',
    h: '“Where does our data go?” shapes every design.',
    p: 'In the pilots I run, no price, stock or customer data goes to an agent, and anything sensitive is anonymised before it leaves the client. Open weights and deployments that run on the client’s own terms answer that question at the root. I want to deploy that answer.',
  },
  {
    k: 'Already on Mistral',
    h: 'I’ve shipped on your models.',
    p: 'My team’s Hubble agent runs on Mistral Small 4 with mistral-embed, and Mistral Small was one of our two audited judges. My AI masterclass demo calls Mistral Small live.',
  },
  {
    k: 'The job I already do',
    h: 'Forward deployed, at the source.',
    p: 'I already live between the client and the code. At Mistral, every client lesson flows back to the people who build the models. That loop is where I want to work.',
  },
]
