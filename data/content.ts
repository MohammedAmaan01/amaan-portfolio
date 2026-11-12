export type ContentTheme = {
  title: string;
  description: string;
};

export const contentThemes: ContentTheme[] = [
  {
    title: "Communication",
    description: "Saying the thing clearly, without dressing it up.",
  },
  {
    title: "Public speaking",
    description: "What happens to a room when you own the pause.",
  },
  {
    title: "Stage presence",
    description: "Presence is practice, not personality.",
  },
  {
    title: "Psychology & behaviour",
    description: "Why people do the things they do, applied to real life.",
  },
  {
    title: "Confidence & articulation",
    description: "Building the ability to speak before you feel ready.",
  },
  {
    title: "Learning & execution",
    description: "Entrepreneurship, discipline and finishing the work.",
  },
];

export type VideoSlot = {
  id: string;
  index: string;
  category: string;
  youtubeId: string | null;
  title: string | null;
  description: string | null;
};

/**
 * Add real videos here. Nothing is displayed unless it was provided.
 * `youtubeId` powers the embed; `title` and `description` are shown on the card.
 */
export const videoSlots: VideoSlot[] = [
  {
    id: "slot-01",
    index: "01",
    category: "Communication",
    youtubeId: null,
    title: null,
    description: null,
  },
  {
    id: "slot-02",
    index: "02",
    category: "Public speaking",
    youtubeId: null,
    title: null,
    description: null,
  },
  {
    id: "slot-03",
    index: "03",
    category: "Psychology",
    youtubeId: null,
    title: null,
    description: null,
  },
];
