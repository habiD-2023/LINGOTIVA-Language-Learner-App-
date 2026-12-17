export interface Course {
  name: string;
  country: string;
  description: string;
  category: string;
  lessons: number;
  modules: string[];
}

export const courseData: Course[] = [
  {
    name: "English",
    country: "🇬🇧",
    description: "Build confidence in the world's most widely used language.",
    category: "Global communication",
    lessons: 48,
    modules: [
      "Getting started with English",
      "Everyday words and expressions",
      "Building your first sentences",
      "Speaking in everyday situations",
    ],
  },
  {
    name: "French",
    country: "🇫🇷",
    description: "Discover French through practical communication and culture.",
    category: "Romance language",
    lessons: 42,
    modules: [
      "Bonjour: Your first French words",
      "Introducing yourself",
      "Everyday vocabulary",
      "Simple conversations",
    ],
  },
  {
    name: "Spanish",
    country: "🇪🇸",
    description: "Learn to communicate naturally in Spanish-speaking settings.",
    category: "Global communication",
    lessons: 40,
    modules: [
      "Hola: Your first Spanish words",
      "Introducing yourself",
      "Useful everyday expressions",
      "Building simple conversations",
    ],
  },
  {
    name: "German",
    country: "🇩🇪",
    description: "Develop practical German skills for study, work and travel.",
    category: "European language",
    lessons: 40,
    modules: [
      "Hallo: Your first German words",
      "Introducing yourself",
      "Essential German vocabulary",
      "Everyday communication",
    ],
  },
];
