import {
  BadgeCheck,
  Clock3,
  Droplets,
  FlaskConical,
  HandPlatter,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Sprout,
  Wheat
} from "lucide-react";

export const navLinks = [
  { href: "#rituals", label: "Rituals" },
  { href: "#story", label: "Our story" },
  { href: "#difference", label: "Why Zivanta" },
  { href: "#products", label: "Products" }
];

// Kept as shared story data for the legacy craft component.
export const ingredientCards = [
  { title: "Naturally fermented", copy: "Patiently prepared for a layered, refreshing profile.", icon: FlaskConical },
  { title: "Traditional spices", copy: "A measured warmth inspired by Indian culinary memory.", icon: Sparkles },
  { title: "Selected ingredients", copy: "Chosen for clarity, aroma, and a clean finish.", icon: Wheat },
  { title: "Heritage taste", copy: "Rooted in recipes cherished across generations.", icon: Leaf }
];

export const promiseCards = [
  { title: "Quality led", icon: BadgeCheck },
  { title: "Clean profile", icon: ShieldCheck },
  { title: "Freshly different", icon: Sprout }
];

export const features = [
  { title: "Naturally Fermented", copy: "Time does the work, just as it always has.", icon: FlaskConical },
  { title: "Live Probiotic Culture", copy: "A living ritual crafted for your everyday.", icon: Droplets },
  { title: "Traditional Indian Recipe", copy: "Rooted in recipes remembered across generations.", icon: Sparkles },
  { title: "Crafted in Small Batches", copy: "Made slowly, with care at every stage.", icon: HandPlatter },
  { title: "Selected Ingredients", copy: "Vegetables and spices chosen for balance.", icon: Wheat },
  { title: "No Artificial Preservatives", copy: "A clean label with nothing unnecessary.", icon: ShieldCheck },
  { title: "Refreshingly Different", copy: "Bright, layered flavour beyond the ordinary.", icon: Sprout },
  { title: "Authentic Taste", copy: "Familiar at heart, refined for now.", icon: Leaf }
];

export const timelineSteps = [
  {
    number: "01",
    title: "Traditional recipes",
    copy: "Heritage-led and passed down with care.",
    icon: Sparkles
  },
  {
    number: "02",
    title: "Natural fermentation",
    copy: "Allowed to deepen slowly, never hurried.",
    icon: Clock3
  },
  {
    number: "03",
    title: "Small batch crafting",
    copy: "Measured, tasted, and made with attention.",
    icon: HandPlatter
  },
  {
    number: "04",
    title: "Premium bottling",
    copy: "Sealed at its most vibrant and refreshing.",
    icon: PackageCheck
  },
  {
    number: "05",
    title: "Delivered fresh",
    copy: "Ready to become part of your daily ritual.",
    icon: BadgeCheck
  }
];
