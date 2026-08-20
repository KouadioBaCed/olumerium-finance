import type { CompanyInfo, KeyStat } from "@/types";

export const COMPANY: CompanyInfo = {
  name: "OLUMERIUM FINANCE",
  legalName: "Olumerium Finance",
  group: "OLUMERIUM GROUP",
  groupUrl: "https://olumeriumgroup.netlify.app/",
  tagline: "Financer les ambitions. Accélérer la croissance.",
  taglineLines: ["Financer les ambitions.", "Accélérer la croissance."],
  positioning: "La branche financière du Groupe OLUMERIUM.",
  description:
    "Nous mobilisons des solutions financières innovantes pour accompagner les entreprises, les institutions et les projets qui transforment l’Afrique et créent de la valeur durable.",
  ceoName: "Oloye Brice",
  ceoTitle: "Président-Directeur Général",
  prospectusEdition: "2025",
  address: {
    street: "Rue des Jardins, Immeuble Olumerium Group",
    district: "Cocody Angré 8ᵉ Tranche",
    city: "Abidjan",
    country: "Côte d’Ivoire",
  },
  phones: ["+225 07 48 55 09 99", "+225 05 45 55 09 99"],
  email: "contact@olumeriumgroup.com",
  website: "www.olumeriumfinance.com",
};

export const KEY_STATS: KeyStat[] = [
  { id: "countries", value: 15, suffix: "+", label: "Pays d’intervention" },
  { id: "operations", value: 100, suffix: "+", label: "Opérations financières réalisées" },
  { id: "amounts", value: 500, prefix: "", suffix: "+ M€", label: "Montants levés et investis" },
  { id: "partners", value: 50, suffix: "+", label: "Partenaires financiers internationaux" },
  { id: "clients", value: 300, suffix: "+", label: "Entreprises accompagnées" },
  { id: "experts", value: 20, suffix: "+", label: "Experts financiers" },
];

export const POSITIONING_TEXT =
  "Nous mobilisons des solutions financières innovantes pour accompagner les entreprises, les institutions et les projets qui transforment l’Afrique et créent de la valeur durable.";

export const INTRO_PARAGRAPHS = [
  "OLUMERIUM FINANCE est la branche financière du Groupe OLUMERIUM.",
  "Nous mobilisons des solutions financières innovantes pour accompagner les entreprises, les institutions et les projets qui transforment l’Afrique et créent de la valeur durable.",
  "Notre expertise, notre réseau international et notre engagement nous permettent d’offrir des services financiers sur mesure et à forte valeur ajoutée.",
];

export const VISION_TEXT =
  "Être le partenaire financier de référence en Afrique, reconnu pour notre excellence, notre innovation et notre impact positif sur les économies.";

export const MISSION_TEXT =
  "Fournir des solutions financières innovantes et responsables pour soutenir la croissance des entreprises, financer les projets structurants et contribuer au développement durable du continent.";

export const CLOSING_STATEMENT =
  "Ensemble, finançons les idées d’aujourd’hui pour construire l’Afrique de demain.";

export const APPROACH_INTRO =
  "Nous combinons expertise locale, standards internationaux et innovation pour offrir des solutions financières adaptées aux besoins de nos clients et aux défis du développement.";
