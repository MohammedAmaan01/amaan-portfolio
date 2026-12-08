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
  /** When set, the card links to a full case-study page instead of the modal. */
  href?: string;
  /** Optional real screenshot shown on the card; falls back to generated artwork. */
  cover?: { src: string; alt: string };
  /** Optional muted product clip that replaces the still cover on the card. */
  preview?: { src: string; poster: string; alt: string };
};

/**
 * The one project that is actively being built rather than shipped.
 * Deliberately not part of `projects`: it has no case study and no public link.
 */
export const currentlyBuilding = {
  title: "AI Growth OS",
  category: "AI product",
  status: "In development",
  tagline:
    "An AI-powered business intelligence and growth platform for teams that need answers, not more dashboards.",
  tech: ["Next.js", "TypeScript", "Supabase", "AI agents"],
};

/**
 * Only verified, supplied information is used here.
 * Links / screenshots / metrics are intentionally absent until provided.
 */
export const projects: Project[] = [
  {
    slug: "seatrace",
    title: "SeaTrace",
    category: "Applied AI · Earth observation",
    year: "2026",
    status: "Hackathon prototype · live demo",
    tagline:
      "AI-powered maritime oil-spill detection, drift analysis and vessel attribution using Sentinel-1 SAR imagery and AIS data.",
    problem:
      "Oil discharged at sea is hard to find and harder to attribute. Satellite radar can reveal a slick, but a dark shape on a SAR scene is a lead, not proof of who caused it.",
    solution:
      "SeaTrace turns Sentinel-1 imagery and AIS vessel traffic into an investigation workflow: detect candidate slicks, verify them with a model, model where the oil drifted from, and rank the vessels that were plausibly nearby.",
    contribution:
      "I built the SAR detection stage and the AI verification layer — the ResNet-18 classifier and Grad-CAM overlays that decide which candidates are worth investigating.",
    tech: [
      "Python",
      "PyTorch",
      "ResNet-18",
      "Grad-CAM",
      "FastAPI",
      "Leaflet",
      "Rasterio",
      "GFW AIS",
    ],
    implemented: [
      "Sentinel-1 SAR detection stage that surfaces spill candidates",
      "ResNet-18 classifier that verifies each candidate",
      "Grad-CAM overlays so a reviewer can see what the model responded to",
      "Verified candidates handed to the drift, AIS and dashboard stages",
    ],
    planned: [
      "Validate the drift model against measured trajectories",
      "Calibrate attribution confidence with reviewers",
      "Evaluate beyond a single example run",
    ],
    mediaNote:
      "Real product screenshots from one example run are included in the case study. The run demonstrates the workflow; it is not a model-performance benchmark.",
    links: {
      github: "https://github.com/Manik-Manohar/SeaTrace",
      demo: "https://seatrace.onrender.com",
    },
    accent: "ice",
    featured: true,
    href: "/work/seatrace",
    cover: {
      src: "/seatrace/dashboard-overview.png",
      alt: "SeaTrace investigation dashboard showing detected spill candidates on a map",
    },
    preview: {
      src: "/seatrace/preview.mp4",
      poster: "/seatrace/dashboard-overview.png",
      alt: "Screen recording of the SeaTrace investigation dashboard",
    },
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
    mediaNote:
      "Screenshots and a demo clip have not been supplied yet. The live demo is linked above.",
    links: {
      github:
        "https://github.com/MohammedAmaan01/Real-Time-Sign-Language-Detection-model/blob/main/README.md",
      demo: "https://accessi-speak-5e32885d.base44.app",
    },
    accent: "purple",
    cover: {
      src: "/images/projects/sign-language.png",
      alt: "Real-Time Sign Language Detection project screenshot",
    },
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
    cover: {
      src: "/images/projects/machine-health.png",
      alt: "Tinkercad breadboard layout for the machine health monitoring prototype",
    },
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
    links: {
      github: "https://github.com/MohammedAmaan01/EV---BMS/blob/main/README.md",
      demo: null,
    },
    accent: "ice",
    cover: {
      src: "/images/projects/batteryiq.png",
      alt: "BatteryIQ battery-management project screenshot",
    },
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
    links: { github: "https://github.com/MohammedAmaan01/Stable-Diffusion-app", demo: null },
    accent: "purple",
    cover: {
      src: "/images/projects/genai-image.png",
      alt: "Generative AI image generator interface screenshot",
    },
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
    cover: {
      src: "/images/projects/seed-germination.png",
      alt: "Solar-powered seed germination robot project screenshot",
    },
  },
];
