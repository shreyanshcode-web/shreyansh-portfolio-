const config = {
  title: "Shreyansh Singh | AI/ML Engineer · Agentic AI · Full-Stack Developer",
  description: {
    long: "B.Tech Computer Science & Engineering undergraduate (Expected 2028) building autonomous LLM agent harnesses, bitemporal graph-memory systems, applied ML/geospatial pipelines, and 20+ production Vercel web applications. Certified across Oracle Cloud/AI, Google ADK, Neo4j, and Cisco Cybersecurity.",
    short:
      "AI/ML Engineer, Agentic AI Developer, and Full-Stack Builder — 20+ live apps, interactive project sandbox, and 15 verified certifications.",
  },
  keywords: [
    "Shreyansh Singh",
    "Shreyansh Singh portfolio",
    "AI/ML Engineer",
    "Agentic AI",
    "Full-Stack Developer",
    "Data Scientist",
    "Python",
    "Next.js",
    "FastAPI",
    "Machine Learning",
    "LLM",
    "MCP",
    "Graph Memory",
    "Oracle Certified",
    "Google ADK",
    "Neo4j Certified Professional",
    "Cisco Cybersecurity",
    "PLE-Graph-Harness",
    "VentureIQ",
    "CivicPulse",
    "Viraasat",
    "OptiDoc",
  ],
  author: "Shreyansh Singh",
  email: "shreyansh.singh.20.12.2005@gmail.com",
  phone: "+91 9453359700",
  location: "Kanpur, Uttar Pradesh, India",
  site:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://shreyansh-portfolio-web-ten.vercel.app"),
  apiUrl:
    process.env.NEXT_PUBLIC_API_URL || "https://shreyansh-portfolio-api.onrender.com",
  resumeUrl: "/resume/Shreyansh_Singh_Resume_ATS.pdf",

  get ogImg() {
    return this.site + "/assets/projects-screenshots/ple-3d-studio.webp";
  },
  social: {
    github: "https://github.com/shreyanshcode-web",
    linkedin: "https://www.linkedin.com/in/shreyansh-singh-7-7-7-7-7-7-/",
    leetcode: "https://leetcode.com/u/shreyanshcode-web/",
    medium: "https://medium.com/@snghsher1",
    substack: "https://substack.com/@shreyanshsingh7777",
    twitter: "",
    instagram: "",
    facebook: "",
  },
};
export { config };
