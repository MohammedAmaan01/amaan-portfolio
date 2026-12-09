export type ContentTheme = {
  title: string;
  description: string;
};

export const contentThemes: ContentTheme[] = [
  {
    title: "Entrepreneurship",
    description: "Insights from building, shipping and starting up.",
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
    title: "Communication",
    description: "Saying the thing clearly, without dressing it up.",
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

export type Video = {
  id: string;
  theme: string;
  title: string;
  description: string;
  href: string;
  /** Path to the card thumbnail; a designed fallback is shown if it fails. */
  thumbnail: string | null;
};

/**
 * Published clips. Every card links out to the original post rather than
 * embedding a player, so the section stays light.
 */
export const videos: Video[] = [
  {
    id: "believe-and-it-will-be",
    theme: "Entrepreneurship",
    title: "Believe and It Will Be!",
    description:
      "When we believe in ourselves, we start seeing the opportunities already coming our way.",
    href: "https://www.instagram.com/reel/De41IgyzrDZ/",
    thumbnail: "/images/videos/entrepreneurship.png",
  },
  {
    id: "3-simple-habits",
    theme: "Communication",
    title: "3 Simple Habits to Become a Better Communicator",
    description: "Three small habits that make you easier to understand.",
    href: "https://www.instagram.com/reel/DbJOlqxzPbg/",
    thumbnail: "/images/videos/communication.png",
  },
  {
    id: "improve-communication-skills",
    theme: "Learning in public",
    title: "I Was Exploring How to Improve Communication Skills",
    description:
      "What I found while working on my own communication, shared as I went.",
    href: "https://www.instagram.com/reel/DV2a8zck_nr/",
    thumbnail: "/images/videos/learning.png",
  },
];
