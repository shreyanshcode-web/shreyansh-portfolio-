import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Database,
  FileSpreadsheet,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiGit,
  SiGithub,
  SiMongodb,
  SiNeo4J,
  SiOpenai,
  SiPython,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const GH = "https://github.com/shreyanshcode-web";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            View on Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  git: {
    title: "Git",
    bg: "black",
    fg: "white",
    icon: <SiGit />,
  },
  github: {
    title: "GitHub",
    bg: "black",
    fg: "white",
    icon: <SiGithub />,
  },
  neo4j: {
    title: "Neo4j",
    bg: "black",
    fg: "white",
    icon: <SiNeo4J />,
  },
  openai: {
    title: "OpenAI API",
    bg: "black",
    fg: "white",
    icon: <SiOpenai />,
  },
  excel: {
    title: "Excel",
    bg: "black",
    fg: "white",
    icon: <FileSpreadsheet />,
  },
  data: {
    title: "Data Processing",
    bg: "black",
    fg: "white",
    icon: <Database />,
  },
  api: {
    title: "API / Live Data",
    bg: "black",
    fg: "white",
    icon: <Activity />,
  },
  automation: {
    title: "Automation",
    bg: "black",
    fg: "white",
    icon: <Workflow />,
  },
  ml: {
    title: "Machine Learning",
    bg: "black",
    fg: "white",
    icon: <BrainCircuit />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  mongodb: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  typescript: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "ventureiq",
    category: "AI · Finance",
    title: "VentureIQ",
    src: "/assets/projects-covers/ventureiq.svg",
    screenshots: [],
    live: "",
    github: `${GH}`,
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.typescript],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.data, PROJECT_SKILLS.api, PROJECT_SKILLS.automation],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            VentureIQ is an AI financial analysis platform that processes and
            analyzes company financial data to surface actionable insights and
            recommendations. 🏦📊
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">What I built</TypographyH3>
          <p className="font-mono mb-2">
            • Designed data processing pipelines to structure and clean large
            financial datasets.
          </p>
          <p className="font-mono mb-2">
            • Built automated analysis logic for decision support.
          </p>
          <p className="font-mono mb-2">
            • Focused on real-time insights and a scalable architecture.
          </p>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "evo-ai-wallet",
    category: "Crypto · Automation",
    title: "Evo AI Wallet",
    src: "/assets/projects-covers/evo-ai-wallet.svg",
    screenshots: [],
    live: "",
    github: `${GH}`,
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.typescript],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.api, PROJECT_SKILLS.automation, PROJECT_SKILLS.node],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Evo AI Wallet is a crypto wallet application that analyzes live
            market data to identify investment opportunities. 🪙📈
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">What I built</TypographyH3>
          <p className="font-mono mb-2">
            • Integrated real-time data feeds and market APIs into the application.
          </p>
          <p className="font-mono mb-2">
            • Built an automated recommendation layer on top of continuously
            updating data.
          </p>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "proact",
    category: "AI · Developer Tools",
    title: "PROACT Agent",
    src: "/assets/projects-covers/proact.svg",
    screenshots: [],
    live: "",
    github: `${GH}`,
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.openai, PROJECT_SKILLS.automation],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            PROACT Agent is an AI-powered coding assistant for code generation,
            debugging, and automation. 🤖⌨️
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">What I built</TypographyH3>
          <p className="font-mono mb-2">
            • Built using Python and a GPT-based architecture.
          </p>
          <p className="font-mono mb-2">
            • Implemented automated code completion and bug detection.
          </p>
          <p className="font-mono mb-2">
            • Focused on structuring and processing code-related data for
            developer productivity.
          </p>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "viraasat",
    category: "Web · Full-Stack",
    title: "Viraasat",
    src: "/assets/projects-covers/viraasat.svg",
    screenshots: [],
    live: "",
    github: `${GH}`,
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.mongodb],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Viraasat is a platform supporting local artisans through digital
            presence and product discovery. 🧶✨
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">What I built</TypographyH3>
          <p className="font-mono mb-2">
            • Worked on full-stack features covering data presentation.
          </p>
          <p className="font-mono mb-2">
            • Focused on usability and accessibility for a wider audience.
          </p>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "adaptive-learning-engine",
    category: "ML · EdTech",
    title: "Adaptive Learning Engine",
    src: "/assets/projects-covers/adaptive-learning.svg",
    screenshots: [],
    live: "",
    github: `${GH}`,
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ml, PROJECT_SKILLS.data],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            An adaptive learning system that personalizes content based on user
            performance and behavior. 🧠📚
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">What I built</TypographyH3>
          <p className="font-mono mb-2">
            • Implemented logic to process and structure behavioral/performance
            data for personalization.
          </p>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "research-blogs-platform",
    category: "Web · Content",
    title: "Research Blogs Platform",
    src: "/assets/projects-covers/research-blogs.svg",
    screenshots: [],
    live: "",
    github: `${GH}`,
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.mongodb],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A content platform for publishing technical and research-based
            articles. ✍️📖
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">What I built</TypographyH3>
          <p className="font-mono mb-2">
            • Implemented a dynamic content management system.
          </p>
          <p className="font-mono mb-2">
            • Supports structured content and rich media publishing.
          </p>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
];

export default projects;