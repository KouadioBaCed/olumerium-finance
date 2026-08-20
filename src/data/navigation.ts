import type { NavLink } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "À propos", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Secteurs", href: "/sectors" },
  { label: "Notre approche", href: "/approach" },
  { label: "Partenaires", href: "/partners" },
];

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "À propos",
    links: [
      { label: "Qui sommes-nous", href: "/about" },
      { label: "Vision", href: "/about/vision" },
      { label: "Mission", href: "/about/mission" },
      { label: "Valeurs", href: "/about/values" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Nos solutions", href: "/solutions" },
      { label: "Secteurs", href: "/sectors" },
      { label: "Notre approche", href: "/approach" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Partenaires", href: "/partners" },
      { label: "Nous contacter", href: "/contact" },
    ],
  },
];

export const LEGAL_LINKS: NavLink[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
  { label: "Cookies", href: "/cookies" },
];
