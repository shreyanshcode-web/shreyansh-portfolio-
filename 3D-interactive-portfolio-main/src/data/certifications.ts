export type CertCategory =
  | "All"
  | "Oracle"
  | "Google"
  | "Security & Graph"
  | "Simulations"
  | "Competitions";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertCategory, "All">;
  issued: string;
  expires?: string;
  credentialId?: string;
  url: string;
  skills: string[];
  accent: string;
  featured?: boolean;
};

export const CERT_CATEGORIES: CertCategory[] = [
  "All",
  "Oracle",
  "Google",
  "Security & Graph",
  "Simulations",
  "Competitions",
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "oracle-multicloud",
    title: "Oracle Multicloud Certified Foundations Associate",
    issuer: "Oracle",
    category: "Oracle",
    issued: "Oct 2026",
    expires: "Oct 2028",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=4046773140D70DE31A177FF65FC705A347CECA50628ED867D8503CEB34F12D5F",
    skills: ["Oracle Database", "AWS", "Multicloud"],
    accent: "#ef4444",
    featured: true,
  },
  {
    id: "oracle-fusion-ai-agents",
    title: "Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1",
    issuer: "Oracle",
    category: "Oracle",
    issued: "Apr 2026",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=EC9D2C9ED4ABF7A15AF2A329100BAEA0E03C8E73D221D6A5C2632C049397F48F",
    skills: ["AI Agents", "Artificial Intelligence"],
    accent: "#ef4444",
    featured: true,
  },
  {
    id: "cisco-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    category: "Security & Graph",
    issued: "Oct 2026",
    url: "https://www.credly.com/badges/4944db3a-2ba2-419a-a478-3b23d34b5120/linked_in_profile",
    skills: ["Cybersecurity", "CIA Triad", "Network Defense"],
    accent: "#0ea5e9",
    featured: true,
  },
  {
    id: "google-adk",
    title: "Engineer AI Agents with Agent Development Kit (ADK)",
    issuer: "Google",
    category: "Google",
    issued: "Apr 2026",
    url: "https://www.credly.com/badges/8665c20f-8613-47be-81d6-7150fed7540b/linked_in_profile",
    skills: ["Google ADK", "Agent Development"],
    accent: "#3b82f6",
    featured: true,
  },
  {
    id: "google-enterprise-db-agents",
    title: "Build AI Agents with Enterprise Databases",
    issuer: "Google",
    category: "Google",
    issued: "Apr 2026",
    credentialId: "23731011",
    url: "https://www.skills.google/public_profiles/c8398589-a428-4f85-8998-b776e4eefdf9/badges/23731011?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
    skills: ["AI Agents", "Enterprise SQL", "Databases"],
    accent: "#3b82f6",
    featured: true,
  },
  {
    id: "oci-genai-pro",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    category: "Oracle",
    issued: "Nov 2025",
    expires: "Nov 2027",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=E129CF0A884E66090CE24F7C47F2AF4C6D3CF7B3E43866B7E70ECF88F099D336",
    skills: ["LLMs", "RAG", "Generative AI", "OCI"],
    accent: "#ef4444",
    featured: true,
  },
  {
    id: "oci-ds-pro",
    title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    issuer: "Oracle",
    category: "Oracle",
    issued: "Nov 2025",
    expires: "Nov 2027",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=CBE7587EC30D6AB9AF3A23CAE72FF50C3274A154FE05242E211CD6383D58A319",
    skills: ["Data Science", "ML Pipelines", "OCI"],
    accent: "#ef4444",
  },
  {
    id: "oci-ai-foundations",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    category: "Oracle",
    issued: "Oct 2025",
    expires: "Oct 2027",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=36C356E4E9EFF81B07D88125FD1B31325AD3050C3E7CA7C1F765FB7726A36466",
    skills: ["AI Fundamentals", "Machine Learning", "OCI"],
    accent: "#ef4444",
  },
  {
    id: "neo4j-pro",
    title: "Neo4j Certified Professional",
    issuer: "Neo4j",
    category: "Security & Graph",
    issued: "Jul 2025",
    credentialId: "032c9d01-aa4c-4694-be62-8da75422dee1",
    url: "https://graphacademy.neo4j.com/c/032c9d01-aa4c-4694-be62-8da75422dee1/",
    skills: ["Neo4j", "Cypher", "Knowledge Graphs"],
    accent: "#06b6d4",
    featured: true,
  },
  {
    id: "citi-swe",
    title: "Citi – Technology Software Development Job Simulation",
    issuer: "Forage",
    category: "Simulations",
    issued: "Apr 2026",
    credentialId: "EcGMXLJmc4uTt7JGi",
    url: "https://www.theforage.com/completion-certificates/8eNRcRqBZM9HLvwGw/2jxESPvorR7fmypXj_8eNRcRqBZM9HLvwGw_690a23c8950ea250db6aa1ad_1776078041266_completion_certificate.pdf",
    skills: ["Java", "Software Development", "Risk Systems"],
    accent: "#8b5cf6",
  },
  {
    id: "jpm-quant",
    title: "J.P. Morgan – Quantitative Research Job Simulation",
    issuer: "Forage",
    category: "Simulations",
    issued: "Nov 2025",
    credentialId: "wuE9juTDzCjcyDfJ8",
    url: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/bWqaecPDbYAwSDqJy_Sj7temL583QAYpHXD_690a23c8950ea250db6aa1ad_1762590073117_completion_certificate.pdf",
    skills: ["Quantitative Modeling", "Forecasting", "Python"],
    accent: "#8b5cf6",
  },
  {
    id: "jpm-swe",
    title: "J.P. Morgan – Software Engineering Job Simulation",
    issuer: "Forage",
    category: "Simulations",
    issued: "Nov 2025",
    credentialId: "bcKygKuizznZmhx8F",
    url: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_690a23c8950ea250db6aa1ad_1762468632976_completion_certificate.pdf",
    skills: ["Backend Engineering", "Kafka", "REST APIs"],
    accent: "#8b5cf6",
  },
  {
    id: "redbull-sales",
    title: "Red Bull – On-Premise Sales Job Simulation",
    issuer: "Forage",
    category: "Simulations",
    issued: "Apr 2026",
    credentialId: "fbZeQiMXN2JE7m2hJ",
    url: "https://www.theforage.com/completion-certificates/P2whMfgG9v48cqWwx/s6RNpxzBkpREvE4xk_P2whMfgG9v48cqWwx_690a23c8950ea250db6aa1ad_1776109930300_completion_certificate.pdf",
    skills: ["Stakeholder Strategy", "Negotiation", "Communication"],
    accent: "#8b5cf6",
  },
  {
    id: "adobe-hackathon-r1",
    title: "Adobe University Hackathon 2026 – Round 1 (MCQ & Coding)",
    issuer: "Unstop",
    category: "Competitions",
    issued: "Aug 2026",
    credentialId: "ddd9f6b4-a196-4dff-a678-2f216b4edfd4",
    url: "https://unstop.com/certificate-preview/ddd9f6b4-a196-4dff-a678-2f216b4edfd4?utm_campaign",
    skills: ["Algorithms", "Coding Assessment"],
    accent: "#f59e0b",
  },
  {
    id: "kaggle-hull-tactical",
    title: "Hull Tactical – Market Prediction",
    issuer: "Kaggle",
    category: "Competitions",
    issued: "Competition",
    url: "https://www.kaggle.com/certification/competitions/shreyanshsingh7777/hull-tactical-market-prediction",
    skills: ["Machine Learning", "Time-Series Forecasting"],
    accent: "#f59e0b",
  },
];
