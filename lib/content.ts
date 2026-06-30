import {
  BadgeCheck,
  Clock3,
  FlaskConical,
  Leaf,
  PackageCheck,
  RefreshCw,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Sprout,
  Wheat
} from "lucide-react";

export const navLinks = [
  { href: "#story", label: "Story" },
  { href: "#craft", label: "Craft" },
  { href: "#difference", label: "Difference" },
  { href: "#tradition", label: "Tradition" }
];

export const ingredientCards = [
  {
    title: "Naturally fermented",
    copy: "Patiently prepared to create a layered, refreshing profile.",
    icon: FlaskConical
  },
  {
    title: "Traditional spices",
    copy: "A measured warmth inspired by Indian culinary memory.",
    icon: Sparkles
  },
  {
    title: "Selected ingredients",
    copy: "Chosen for clarity, aroma, and a clean finish.",
    icon: Wheat
  },
  {
    title: "Heritage taste",
    copy: "Rooted in recipes cherished across generations.",
    icon: Leaf
  }
];

export const features = [
  "Naturally fermented using traditional methods",
  "Crafted with carefully selected ingredients",
  "Inspired by generations of Indian recipes",
  "Refreshingly different from conventional soft drinks",
  "Made in small batches for quality and consistency",
  "No artificial preservatives or unnecessary additives"
];

export const timelineSteps = [
  {
    eyebrow: "Origin",
    title: "Age-old Indian recipes",
    copy: "The journey begins with remembered recipes, family tables, and regional fermentation wisdom.",
    icon: ScrollText
  },
  {
    eyebrow: "Selection",
    title: "Spices with restraint",
    copy: "Ingredients are selected for aroma, balance, and their ability to create a refined finish.",
    icon: Sprout
  },
  {
    eyebrow: "Time",
    title: "Slow natural fermentation",
    copy: "Traditional preparation gives Zivanta its character without rushing the process.",
    icon: Clock3
  },
  {
    eyebrow: "Bottle",
    title: "Modern premium craft",
    copy: "The result is polished for today: elegant, refreshing, consistent, and unmistakably rooted.",
    icon: PackageCheck
  }
];

export const promiseCards = [
  { title: "Quality led", icon: BadgeCheck },
  { title: "Clean profile", icon: ShieldCheck },
  { title: "Freshly different", icon: RefreshCw }
];
