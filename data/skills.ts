export type SkillCategory = {
  index: string;
  title: string;
  note: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    index: "01",
    title: "Programming & Software",
    note: "Writing the thing, then making it hold up.",
    skills: ["Python", "C", "HTML", "CSS", "Git & GitHub"],
  },
  {
    index: "02",
    title: "AI & Data",
    note: "Models, vision and the numbers behind them.",
    skills: ["TensorFlow", "OpenCV", "NumPy", "Pandas", "Matplotlib"],
  },
  {
    index: "03",
    title: "Engineering",
    note: "Designing for atoms, not just pixels.",
    skills: ["SolidWorks", "MATLAB", "IoT", "3D Printing"],
  },
  {
    index: "04",
    title: "Business & Leadership",
    note: "Turning intent into organised action.",
    skills: [
      "Market Research",
      "Competitive Intelligence",
      "Project Management",
      "Leadership",
      "Communication",
    ],
  },
];
