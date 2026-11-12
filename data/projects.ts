export type ProjectAccent = "blue" | "purple" | "indigo" | "ice";

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  status: string;
  tagline: string;
  problem: string;
  solution: string;
  contribution: string;
  tech: string[];
  implemented: string[];
  planned: string[];
  mediaNote: string;
  links: {
    github: string | null;
    demo: string | null;
  };
  accent: ProjectAccent;
  featured?: boolean;
};

/**
 * Only verified, supplied information is used here.
 * Links / screenshots / metrics are intentionally absent until provided.
 */
export const projects: Project[] = [
  {
    slug: "ai-growth-os",
    title: "AI Growth OS",
    category: "AI product",
    year: "2026",
    status: "In development",
    tagline:
      "An AI-powered business intelligence and growth platform for teams that need answers, not more dashboards.",
    problem:
      "Small teams sit on useful business data but rarely have the analyst capacity to turn it into decisions. Growth work ends up spread across spreadsheets, disconnected tools and guesswork.",
    solution:
      "A single workspace that brings business data together and pairs it with an AI-agent architecture, built on Next.js and Supabase, to turn raw information into growth direction.",
    contribution:
      "Product direction, system design and full-stack implementation.",
    tech: ["Next.js", "TypeScript", "Supabase", "AI agents"],
    implemented: [
      "Next.js and TypeScript application foundation",
      "Supabase-backed data layer",
      "AI-agent architecture",
    ],
    planned: [
      "Growth recommendation workflows",
      "Multi-source business data connectors",
      "Reporting workspace for teams",
    ],
    mediaNote:
      "No public demo or metrics yet. Feature detail deliberately stays high-level until the build is documented.",
    links: { github: null, demo: null },
    accent: "blue",
    featured: true,
  },
  {
    slug: "sign-language-detection",
    title: "Real-Time Sign Language Detection",
    category: "Computer vision",
    year: "2025",
    status: "Academic prototype",
    tagline:
      "A computer-vision system that reads hand signs from a live camera feed and translates them in real time.",
    problem:
      "Sign language communication is still poorly supported by everyday software. Most tools assume speech or typed input, which excludes deaf and hard-of-hearing users from spontaneous conversation.",
    solution:
      "A real-time pipeline that captures a webcam feed with OpenCV, classifies hand gestures with a TensorFlow model, and returns recognised signs as text while the user signs.",
    contribution:
      "Built the computer-vision pipeline, trained the recognition model and wired up real-time inference.",
    tech: ["Python", "OpenCV", "TensorFlow", "NumPy"],
    implemented: [
      "Webcam capture and frame preprocessing with OpenCV",
      "Gesture classification model trained in TensorFlow",
      "Real-time inference loop",
    ],
    planned: [
      "Expanded vocabulary and continuous signing support",
      "Two-way translation interface",
    ],
    mediaNote: "Screenshots and a demo clip have not been supplied yet.",
    links: { github: null, demo: null },
    accent: "purple",
  },
  {
    slug: "machine-health-monitoring",
    title: "Real-Time Machine Health Monitoring",
    category: "IoT systems",
    year: "2025",
    status: "Prototype",
    tagline:
      "An IoT-based system for watching machine condition in real time and catching faults before they become failures.",
    problem:
      "Unplanned machine downtime is expensive. Most small operations still rely on scheduled servicing or a technician noticing something is wrong, rather than live condition data.",
    solution:
      "A sensor-driven monitoring setup that reports machine condition continuously and supports a predictive-maintenance approach instead of reactive repair.",
    contribution:
      "Sensor setup, data pipeline and the monitoring interface.",
    tech: ["IoT sensors", "Python", "Real-time data", "MATLAB"],
    implemented: [
      "Live sensor data acquisition",
      "Machine condition monitoring interface",
      "Condition-based alerting",
    ],
    planned: [
      "Predictive failure models trained on longer runs",
      "Maintenance history and reporting",
    ],
    mediaNote: "No screenshots, diagrams or demo footage supplied yet.",
    links: { github: null, demo: null },
    accent: "indigo",
  },
  {
    slug: "batteryiq",
    title: "BatteryIQ",
    category: "EV hardware",
    year: "2025",
    status: "Prototype",
    tagline:
      "An EV battery-management prototype for monitoring charge and adding safety protections around the pack.",
    problem:
      "Battery packs in electric vehicles need continuous supervision. Charge imbalance and abnormal conditions degrade range and, in the worst case, become a safety risk.",
    solution:
      "A prototype battery-management system that monitors charge state and implements safety features for abnormal operating conditions.",
    contribution:
      "Prototype design, monitoring logic and safety implementation.",
    tech: ["Embedded systems", "Sensors", "Battery management", "Prototyping"],
    implemented: [
      "Charge monitoring",
      "Safety features for abnormal conditions",
      "Prototype BMS workflow",
    ],
    planned: [
      "Cell balancing",
      "Thermal modelling and telemetry",
    ],
    mediaNote: "Hardware photos and wiring diagrams are still to be added.",
    links: { github: null, demo: null },
    accent: "ice",
  },
  {
    slug: "generative-image-generator",
    title: "Generative AI Image Generator",
    category: "Generative AI",
    year: "2025",
    status: "Prototype",
    tagline:
      "A Python tool that turns a written prompt into an image through the Hugging Face API.",
    problem:
      "Text-to-image models are powerful but scattered across notebooks and model hubs. Using them comfortably still requires stitching together API calls and outputs.",
    solution:
      "A focused Python interface that takes a prompt, calls a Hugging Face image model, and returns a generated image ready to save.",
    contribution:
      "API integration and generation workflow.",
    tech: ["Python", "Hugging Face API", "REST", "Pillow"],
    implemented: [
      "Prompt input and generation request",
      "Hugging Face API integration",
      "Image output and download",
    ],
    planned: [
      "Prompt presets and style controls",
      "Batch generation",
    ],
    mediaNote: "Example generations are not included yet.",
    links: { github: null, demo: null },
    accent: "purple",
  },
  {
    slug: "solar-seed-germination-robot",
    title: "Solar-Powered Seed Germination Robot",
    category: "Mechanical + embedded",
    year: "2024",
    status: "Final-year concept build",
    tagline:
      "A solar-powered robot that automates seed germination and environmental monitoring.",
    problem:
      "Germination depends on close, consistent control of moisture, light and temperature. Manual monitoring is labour-intensive and easy to get wrong at scale.",
    solution:
      "A mechanical system with embedded sensing, automation and solar power that monitors germination conditions and handles routine intervention without mains electricity.",
    contribution:
      "Mechanical design, embedded integration and system assembly.",
    tech: ["SolidWorks", "Embedded systems", "Sensors", "Solar power", "Automation"],
    implemented: [
      "Mechanical design of the robot platform",
      "Solar power integration",
      "Sensor-based germination monitoring",
    ],
    planned: [
      "Remote telemetry dashboard",
      "Multi-tray scaling",
    ],
    mediaNote: "CAD renders and build photos are yet to be added.",
    links: { github: null, demo: null },
    accent: "indigo",
  },
];
