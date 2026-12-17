export interface Language {
  name: string;
  country: string;
  level: string;
  learners: string;
}

export const languages: Language[] = [
  {
    name: "English",
    country: "🇬🇧",
    level: "A1 – C2",
    learners: "Global language",
  },
  {
    name: "French",
    country: "🇫🇷",
    level: "A1 – C2",
    learners: "Romance language",
  },
  {
    name: "Spanish",
    country: "🇪🇸",
    level: "A1 – C2",
    learners: "Speak with confidence",
  },
  {
    name: "German",
    country: "🇩🇪",
    level: "A1 – C2",
    learners: "Explore new opportunities",
  },
];

export const levels = ["Beginner", "Elementary", "Intermediate", "Advanced"];

export const goals = ["Travel", "Education", "Career", "Personal growth"];
