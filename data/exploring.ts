export type ExploringItem = {
  icon:
    | "bot"
    | "sparkles"
    | "rocket"
    | "brain"
    | "clapperboard"
    | "boxes";
  title: string;
  description: string;
  detail: string;
};

export const exploring: ExploringItem[] = [
  {
    icon: "bot",
    title: "AI agents & automation",
    description:
      "Systems that do more than answer — agents that plan, use tools and finish a task.",
    detail: "Currently the core of AI Growth OS.",
  },
  {
    icon: "sparkles",
    title: "Building AI products",
    description:
      "Moving from model demos to products people can actually rely on.",
    detail: "Design, data and agent architecture.",
  },
  {
    icon: "rocket",
    title: "Entrepreneurship",
    description:
      "How early ideas become businesses: customers, positioning, distribution.",
    detail: "Learned through the incubator and event floors.",
  },
  {
    icon: "brain",
    title: "Psychology & communication",
    description:
      "The mechanics of attention, trust and being understood.",
    detail: "The subject behind most of my content.",
  },
  {
    icon: "clapperboard",
    title: "Content creation",
    description:
      "Short-form video and writing that make useful ideas easy to act on.",
    detail: "Communication, confidence, execution.",
  },
  {
    icon: "boxes",
    title: "Product development",
    description:
      "Turning a vague problem into a scoped, buildable, testable thing.",
    detail: "From mechanical systems to software.",
  },
];
