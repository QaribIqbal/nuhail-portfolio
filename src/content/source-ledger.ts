import type { SourceLedgerEntry } from "@/content/types";

const realEstateSource =
  "https://app.notion.com/p/TechBees-AI-Lead-Response-for-Real-Estate-3b0a34737b6681109648f37a61f61786";
const agencySource =
  "https://app.notion.com/p/TechBees-AI-Automation-for-Marketing-Creative-Agencies-3b0a34737b66817ba1cafae3aa98edd8";
const linkedinSource = "https://www.linkedin.com/in/nuhail-iqbal-a93b1935b/";

export const sourceLedger: readonly SourceLedgerEntry[] = [
  {
    id: "profile-positioning",
    statement: "Nuhail builds AI agents and automation systems for business workflows.",
    evidenceKind: "public-profile",
    sourceLabel: "Nuhail Iqbal on LinkedIn",
    sourceUrl: linkedinSource,
    publish: true,
    publicationNote: "Published as role positioning, not a performance claim.",
  },
  {
    id: "profile-education",
    statement: "Government College University, Lahore, 2023–2026.",
    evidenceKind: "public-profile",
    sourceLabel: "Nuhail Iqbal on LinkedIn",
    sourceUrl: linkedinSource,
    publish: true,
    publicationNote: "Published exactly as the public education entry.",
  },
  {
    id: "real-estate-lead-response",
    statement:
      "Voice and chat workflows can qualify property inquiries, capture requirements, coordinate booking, and hand off to an agent.",
    evidenceKind: "primary-case-study",
    sourceLabel: "TechBees AI Lead Response for Real Estate",
    sourceUrl: realEstateSource,
    publish: true,
    publicationNote: "Presented as a solution demonstration.",
  },
  {
    id: "agency-reporting",
    statement:
      "A scheduled workflow can read structured client data, prepare account-specific summaries, email reports, and confirm delivery internally.",
    evidenceKind: "primary-case-study",
    sourceLabel: "TechBees AI Automation for Marketing & Creative Agencies",
    sourceUrl: agencySource,
    publish: true,
    publicationNote: "Presented as a workflow demonstration.",
  },
  {
    id: "agency-supporting-workflows",
    statement:
      "Geo Dash, automated lead follow-up, and client onboarding are documented as product demonstrations or workflow blueprints.",
    evidenceKind: "primary-case-study",
    sourceLabel: "TechBees AI Automation for Marketing & Creative Agencies",
    sourceUrl: agencySource,
    publish: true,
    publicationNote: "Every card carries its evidence label.",
  },
  {
    id: "nexus-missed-call-follow-up",
    statement:
      "Nexus is a VAPI AI missed-call follow-up system that identifies missed calls from integrated database records and initiates automated callbacks.",
    evidenceKind: "demonstration",
    sourceLabel: "EDM Nexus admin dashboard",
    sourceUrl: "https://admin.edmnexus.ai/",
    publish: true,
    publicationNote: "Presented as a product demo; the dashboard is login-gated.",
  },
  {
    id: "chatbot-hub-rag",
    statement:
      "ChatBot Hub is a RAG knowledge chatbot in n8n: a retrieval pipeline answers questions from a Pinecone vector store and an ingestion pipeline loads the knowledge base.",
    evidenceKind: "demonstration",
    sourceLabel: "ChatBot Hub on GitHub",
    sourceUrl: "https://github.com/NuhailIqbal/chatbot-hub",
    publish: true,
    publicationNote: "Presented as a product demo; the public repo carries sample data only.",
  },
  {
    id: "linkedin-dm-automation",
    statement:
      "LinkedIn DM Automation is a human-in-the-loop outreach workflow in n8n: a leads CSV is researched with PhantomBuster, a personal DM is drafted with Gemini, and nothing sends until a human approves it by email.",
    evidenceKind: "demonstration",
    sourceLabel: "LinkedIn DM Automation on GitHub",
    sourceUrl: "https://github.com/NuhailIqbal/Linked-IN-Automation",
    publish: true,
    publicationNote: "Presented as a product demo; the public repo carries sample data only.",
  },
  {
    id: "scraper-llm-extractor-agent",
    statement:
      "Scraper-LLM-Extractor-Agent is a Python web scraper with LLM extraction: it fetches a URL, cleans the page to readable text, and pulls structured JSON out of it. Local extraction is tested end to end; the LLM path is built and runs with an API key.",
    evidenceKind: "demonstration",
    sourceLabel: "Scraper-LLM-Extractor-Agent on GitHub",
    sourceUrl: "https://github.com/NuhailIqbal/Repo",
    publish: true,
    publicationNote: "Presented as a product demo; the LLM extraction path is built and runs with an API key, not yet run against a live key.",
  },
  {
    id: "stack",
    statement:
      "The documented automation stack includes Make, n8n, Zapier, Airtable, APIs, and custom code.",
    evidenceKind: "primary-case-study",
    sourceLabel: "TechBees case studies",
    sourceUrl: agencySource,
    publish: true,
    publicationNote: "Listed as tool familiarity from the supplied case studies.",
  },
  {
    id: "profile-engineering",
    statement:
      "Public profile activity names workflow engineering, API integrations, web scraping, and AI agents for real business use cases.",
    evidenceKind: "public-profile",
    sourceLabel: "Nuhail Iqbal on LinkedIn",
    sourceUrl: linkedinSource,
    publish: true,
    publicationNote: "Published as capability language without ranking expertise.",
  },
  {
    id: "excluded-metrics",
    statement: "Prototype-only hours saved, ROI, response, and percentage claims.",
    evidenceKind: "excluded-draft",
    sourceLabel: "Archived local prototype",
    sourceUrl: "archive/legacy-static/index.html",
    publish: false,
    publicationNote: "Excluded because the supplied sources do not verify these claims.",
  },
  {
    id: "excluded-testimonials",
    statement: "Prototype testimonials attributed to unnamed client personas.",
    evidenceKind: "excluded-draft",
    sourceLabel: "Archived local prototype",
    sourceUrl: "archive/legacy-static/index.html",
    publish: false,
    publicationNote: "Excluded because no attributable permission or source was supplied.",
  },
];
