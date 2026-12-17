const config = {
  title: "Shreyansh Singh | Aspiring Data Scientist | Python Developer",
  description: {
    long: "Computer Science undergraduate with hands-on project experience in Python, data processing pipelines, API integration, and automation. Skilled in building AI-driven applications for financial analysis, recommendation systems, and developer productivity tools.",
    short:
      "Aspiring Data Scientist and Python Developer focused on data processing, API integration, automation, and AI-driven applications.",
  },
  keywords: [
    "SHREYANSH SINGH",
    "Shreyansh Singh portfolio",
    "portfolio",
    "Aspiring Data Scientist",
    "Python Developer",
    "Data Processing",
    "API Integration",
    "Automation",
    "Machine Learning",
    "AI",
    "Oracle Cloud Data Science",
    "Neo4j",
    "VentureIQ",
    "PROACT Agent",
  ],
  author: "Shreyansh Singh",
  email: "shreyansh.singh.20.12.2005@gmail.com",
  site:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  apiUrl:
    process.env.NEXT_PUBLIC_API_URL || "https://shreyansh-portfolio-api.onrender.com",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/shreyansh-singh-7-7-7-7-7-7-/",
    instagram: "",
    facebook: "",
    github: "https://github.com/shreyanshcode-web",
  },
};
export { config };
