export const projectCategories = [
  "All",
  "Interface Design",
  "AI",
  "Software",
  "Games",
] as const;

export type ProjectCategory = Exclude<
  (typeof projectCategories)[number],
  "All"
>;

export type ProjectMedia =
  | {
      kind: "image";
      src: string;
      alt: string;
      videoSrc?: string;
      // Width to height of the frame, when it is not the usual 2 to 1.
      aspectRatio?: string;
    }
  | {
      kind: "embed";
      src: string;
      title: string;
    }
  | {
      kind: "placeholder";
      label: string;
    };

export type CaseStudyStatus = "draft" | "published";

export type CaseStudySection = {
  heading: string;
  body?: string;
  points?: { title: string; text: string }[];
};

export type Project = {
  slug: string;
  title: string;
  descriptor: string;
  intro: string;
  description: string;
  role: string;
  timeline: string;
  yearGroup: "Current" | "2026" | "2025" | "2024" | "2023";
  // File name in public/fabric, and in public/fabric/thumb for the small square.
  fabric: string;
  fabricPosition?: string;
  // Where a long title breaks when it is set on two lines.
  titleLines?: [string, string];
  categories: ProjectCategory[];
  tags: string[];
  media: ProjectMedia;
  featured?: boolean;
  caseStudy?: {
    slug: string;
    status: CaseStudyStatus;
    projectStatus?: string;
    sections?: CaseStudySection[];
  };
  externalLink?: {
    label: string;
    href: string;
  };
};

export const projects: Project[] = [
  {
    slug: "threadforge",
    title: "Threadforge",
    descriptor: "Multi-Agent Investigation Game Generation Pipeline",
    intro:
      "An end-to-end multi-agent pipeline designed to plan, generate, review, validate, and deploy interconnected investigation games.",
    description:
      "Threadforge turns natural-language briefs into interconnected, multimodal investigation games. Its specialized agents handle world design, level planning, puzzle generation, review, website composition, and supporting media, while persistent world data and deterministic validation help maintain coherence and solvability across the generated experience.",
    role: "AI Agent Engineer",
    timeline: "August 2026 to Present",
    yearGroup: "Current",
    fabric: "lace",
    fabricPosition: "50% 30%",
    categories: ["AI", "Software"],
    tags: ["TypeScript", "LLM Agents", "Tool Calling", "Vitest"],
    media: {
      kind: "placeholder",
      label: "Threadforge pipeline preview",
    },
    featured: true,
    caseStudy: { slug: "threadforge", status: "draft" },
    externalLink: {
      label: "View Repository",
      href: "https://github.com/vantemoon/agentic-puzzle-generator",
    },
  },
  {
    slug: "box-blitz",
    title: "Box Blitz",
    descriptor: "First-Person Shooter Capstone",
    intro:
      "A single-player first-person shooter built in Unreal Engine by a 42-person team and planned for release on Steam in February 2027.",
    description:
      "I work primarily as a gameplay and tools programmer. I built a reusable C++ health component, pickup mechanics, and canister interactions, along with tools for performance benchmarking, playtest analytics, and debugging. I also contributed to build automation, localization, controller aim assistance, and Linux and Steam Deck builds.",
    role: "Gameplay and Tools Programmer",
    timeline: "June 2026 to December 2026",
    yearGroup: "Current",
    fabric: "blocks",
    categories: ["Games"],
    tags: ["Unreal Engine 5", "C++", "Tools", "Performance", "Steam Deck"],
    media: {
      kind: "image",
      src: "/box-blitz.webp",
      alt: "Box Blitz poster with the game's logo over painted box monsters",
      aspectRatio: "16 / 9",
    },
    featured: true,
    caseStudy: {
      slug: "box-blitz",
      status: "published",
      projectStatus: "Coming to Steam in February 2027",
      sections: [
        {
          heading: "Overview",
          body: "Box Blitz is our cohort's capstone project at SMU Guildhall, a single-player first-person shooter set in a ten-year-old's imagination. Players fight box monsters with a homemade Tool Gun, using interchangeable canisters as both weapons and movement tools.",
        },
        {
          heading: "My Role",
          body: "I contribute primarily as a gameplay and tools programmer. My work spans reusable C++ systems, player interactions, and the tools and build workflow that support the team's development.",
        },
        {
          heading: "Gameplay Systems",
          points: [
            {
              title: "Health component",
              text: "Implemented a reusable C++ HealthComponent to manage health-related functionality.",
            },
            {
              title: "Pickups and canisters",
              text: "Developed pickup mechanics and the canister interaction systems.",
            },
            {
              title: "Controller support",
              text: "Contributed to aim assistance for players using a controller.",
            },
            {
              title: "Localization",
              text: "Integrated string tables to make in-game text easier to maintain and localize.",
            },
          ],
        },
        {
          heading: "Performance and Playtesting",
          points: [
            {
              title: "Automated benchmarking",
              text: "Developed tools that measure FPS, frame times, and performance consistency.",
            },
            {
              title: "Comparison tools",
              text: "Built tools for comparing changes and analyzing the differences between them.",
            },
            {
              title: "Playtest analytics",
              text: "Implemented interaction recording and data collection for analyzing player behavior.",
            },
            {
              title: "Profiling",
              text: "Worked on profiling the game and identifying runtime performance issues.",
            },
          ],
        },
        {
          heading: "Builds and Workflow",
          points: [
            {
              title: "Build automation",
              text: "Worked on an automated build script that updates the project version and handles Perforce submissions.",
            },
            {
              title: "Linux and Steam Deck",
              text: "Worked on builds for Linux and Steam Deck.",
            },
            {
              title: "Developer utilities",
              text: "Built C++ utilities to support testing, debugging, and performance analysis.",
            },
            {
              title: "Scalability documentation",
              text: "Wrote documentation that helps the team understand and configure performance settings.",
            },
          ],
        },
      ],
    },
    externalLink: {
      label: "View on SMU Guildhall",
      href: "https://www.smu.edu/guildhall/academics/student-games/box-blitz",
    },
  },
  {
    slug: "custom-game-engine",
    title: "Custom Game Engine",
    descriptor: "C++ Game Engine",
    intro:
      "A custom C++ engine built from the ground up with DirectX 11 rendering, physics, networking, gameplay systems, and developer tools.",
    description:
      "I built reusable C++ systems for gameplay, collision physics, UI, animation, spatial audio, TCP networking, events, XML configuration, and debugging. The DirectX 11 renderer supports indexed geometry, HLSL shaders, normal mapping, multiple light types, cameras, textures, and runtime visualization tools.",
    role: "C++ Programmer",
    timeline: "August 2025 to Present",
    yearGroup: "Current",
    fabric: "lines",
    titleLines: ["Custom", "Game Engine"],
    categories: ["Software", "Games"],
    tags: ["C++", "DirectX 11", "HLSL", "Engine Tools"],
    media: {
      kind: "image",
      src: "/math.png",
      alt: "Custom C++ game engine debug visualization",
      videoSrc: "/engine.mp4",
    },
    featured: true,
    caseStudy: { slug: "custom-game-engine", status: "draft" },
  },
  {
    slug: "netchess3d",
    title: "NetChess3D",
    descriptor: "Networked 3D Chess",
    intro:
      "A C++ 3D chess game with complete rules, synchronized multiplayer, and a custom rendering pipeline.",
    description:
      "I implemented complete chess rules, non-blocking TCP and IPv4 networking, an event-driven peer protocol, HLSL rendering, and an indexed OBJ asset pipeline.",
    role: "C++ Programmer",
    timeline: "June 2026 to July 2026",
    yearGroup: "2026",
    fabric: "chess",
    fabricPosition: "50% 40%",
    categories: ["Software", "Games"],
    tags: ["C++", "Networking", "HLSL", "Multiplayer"],
    media: { kind: "placeholder", label: "NetChess3D project preview" },
  },
  {
    slug: "stacklands",
    title: "Stacklands",
    descriptor: "Card-Based Village Prototype",
    intro:
      "A data-driven C++ card game with stacking, crafting, resource production, survival, and combat.",
    description:
      "I built XML-defined cards and recipes, card interaction and stacking, timed production, configurable resource consumption, weighted loot pools, and the supporting economy and survival systems in my custom engine.",
    role: "C++ Programmer",
    timeline: "June 2026 to July 2026",
    yearGroup: "2026",
    fabric: "strips",
    categories: ["Games"],
    tags: ["C++", "Gameplay", "Data-Driven Design", "UI"],
    media: {
      kind: "image",
      src: "/stacklands.jpg",
      alt: "Stacklands card game prototype",
      videoSrc: "/stacklands.mp4",
    },
  },
  {
    slug: "hamsterballin",
    title: "Hamsterballin'",
    descriptor: "Shipped Kart Racing Game",
    intro: "A kart racing game shipped on Steam by a 43-person team.",
    description:
      "As lead programmer, I translated team goals into technical plans, coordinated programming work across disciplines, tracked dependencies and risks, supported integration, maintained build stability, and helped guide the project through its Steam release.",
    role: "Lead Programmer",
    timeline: "January 2026 to May 2026",
    yearGroup: "2026",
    fabric: "circle",
    fabricPosition: "50% 45%",
    categories: ["Games"],
    tags: ["Unreal Engine 5", "Leadership", "Integration", "Steam"],
    media: {
      kind: "embed",
      src: "https://www.youtube.com/embed/DW9M2h70mUY",
      title: "Hamsterballin' trailer",
    },
    featured: true,
    caseStudy: { slug: "hamsterballin", status: "draft" },
    externalLink: {
      label: "View on Steam",
      href: "https://store.steampowered.com/app/4319370/Hamsterballin/",
    },
  },
  {
    slug: "doomenstein",
    title: "Doomenstein",
    descriptor: "Data-Driven First-Person Shooter",
    intro:
      "A C++ first-person shooter with configurable content, AI controllers, and split-screen multiplayer.",
    description:
      "I implemented data-driven maps, actors, weapons, animations, and audio along with physics-based movement, projectiles, hitscan weapons, enemy AI, and local multiplayer.",
    role: "C++ Programmer",
    timeline: "March 2026 to May 2026",
    yearGroup: "2026",
    fabric: "flames",
    categories: ["Games"],
    tags: ["C++", "Gameplay", "AI", "Multiplayer"],
    media: { kind: "placeholder", label: "Doomenstein project preview" },
  },
  {
    slug: "out-of-the-dark",
    title: "Out of the Dark",
    descriptor: "Top-Down Horror Game",
    intro:
      "A top-down horror game where I built core gameplay, enemy AI, menus, sanity, and dynamic audio systems.",
    description:
      "As the sole programmer, I built reusable Unity menus, state-based enemy AI, a responsive sanity system, dynamic audio, player interactions, and supporting gameplay systems while helping the team maintain build stability.",
    role: "General Programmer",
    timeline: "September 2025 to December 2025",
    yearGroup: "2025",
    fabric: "rose",
    categories: ["Games"],
    tags: ["Unity", "C#", "Gameplay", "AI"],
    media: {
      kind: "embed",
      src: "https://www.youtube.com/embed/yxlQpKpnryw",
      title: "Out of the Dark trailer",
    },
  },
  {
    slug: "metamesh",
    title: "MetaMesh",
    descriptor: "3D Asset Generative AI Pipeline",
    intro:
      "A modular pipeline for generating PBR-textured 3D assets from single images.",
    description:
      "I integrated Stable Fast 3D and MaterialSeg3D into containerized Python services with REST APIs, then built a React and Three.js interface for generation controls, interactive previews, and asset export.",
    role: "Full Stack Programmer",
    timeline: "August 2024 to May 2025",
    yearGroup: "2025",
    fabric: "net",
    fabricPosition: "50% 60%",
    categories: ["Interface Design", "AI", "Software"],
    tags: ["Python", "React", "Three.js", "Docker"],
    media: { kind: "placeholder", label: "MetaMesh project preview" },
    externalLink: {
      label: "View Repository",
      href: "https://github.com/vantemoon/MetaMesh",
    },
  },
  {
    slug: "glimmerwood",
    title: "Glimmerwood",
    descriptor: "Side-Scrolling Adventure",
    intro:
      "A side-scroller with player abilities, interactive boss encounters, and scripted gameplay events.",
    description:
      "As the sole programmer, I built the project in GameMaker Studio using GML and implemented its player abilities, boss encounters, and scripted gameplay systems.",
    role: "General Programmer",
    timeline: "August 2024 to December 2024",
    yearGroup: "2024",
    fabric: "leaves",
    fabricPosition: "50% 40%",
    categories: ["Games"],
    tags: ["GameMaker Studio", "GML", "Gameplay", "Boss Design"],
    media: { kind: "placeholder", label: "Glimmerwood project preview" },
  },
  {
    slug: "progressive-sentences",
    title: "Progressive Sentences",
    descriptor: "Language Learning Research Prototype",
    intro:
      "An interactive language-learning prototype refined through iterative usability research.",
    description:
      "At the Synteraction Lab, I reviewed multimedia-learning systems, built Python and React prototypes, led usability studies, and translated findings into concrete interaction improvements.",
    role: "Research Intern",
    timeline: "February 2024 to December 2024",
    yearGroup: "2024",
    fabric: "rows",
    titleLines: ["Progressive", "Sentences"],
    categories: ["Interface Design"],
    tags: ["HCI", "React", "Prototyping", "Usability Testing"],
    media: {
      kind: "placeholder",
      label: "Progressive Sentences research preview",
    },
    externalLink: {
      label: "View Publication",
      href: "https://doi.org/10.1145/3737821.3749564",
    },
  },
  {
    slug: "metalcore",
    title: "MetalCore",
    descriptor: "Award-Winning Action Game",
    intro:
      "A multidisciplinary Unreal Engine project featuring combat, progression, an in-game economy, and upgrade interfaces.",
    description:
      "I developed the economy, upgrade systems, interfaces, combat, progression, and core gameplay loops as a gameplay and UI programmer. The project received a Best Project Award.",
    role: "Gameplay and UI Programmer",
    timeline: "January 2023 to May 2023",
    yearGroup: "2023",
    fabric: "metal",
    categories: ["Interface Design", "Games"],
    tags: ["Unreal Engine 5", "UI", "Gameplay", "Progression"],
    media: { kind: "placeholder", label: "MetalCore project preview" },
  },
  {
    slug: "castingcouch",
    title: "CastingCouch",
    descriptor: "Mobile Casting Platform",
    intro:
      "A mobile casting platform shaped through user research, prototyping, heuristic evaluation, and usability testing.",
    description:
      "I co-designed the product using a user-centered process, translated interviews and surveys into requirements, developed flows and prototypes in Balsamiq and Figma, and iterated on feedback, user control, and information architecture through evaluation and testing.",
    role: "Interface Designer and Prototyper",
    timeline: "January 2023 to April 2023",
    yearGroup: "2023",
    fabric: "florals",
    categories: ["Interface Design"],
    tags: ["Figma", "Balsamiq", "User Research", "Usability Testing"],
    media: { kind: "placeholder", label: "CastingCouch prototype preview" },
    caseStudy: { slug: "castingcouch", status: "draft" },
    externalLink: {
      label: "View Design Portfolio",
      href: "https://lemonsu2001.wixsite.com/cs3240-portfolio",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const caseStudyProjects = projects.filter((project) => project.caseStudy);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
