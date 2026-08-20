import type { Partner } from "@/types";

/**
 * IMPORTANT: none of the organizations below have been confirmed as
 * official partners of Olumerium Finance. They are listed here only
 * because they were mentioned as reference names in the project
 * brief, with status "to-confirm" so they render as pending/removable
 * until client validation. No third-party logos are used — names
 * only — until authorized brand assets are supplied.
 */
export const PARTNERS: Partner[] = [
  { id: "ifc", name: "IFC", fullName: "International Finance Corporation", status: "to-confirm" },
  { id: "afdb", name: "AFDB", fullName: "African Development Bank Group", status: "to-confirm" },
  { id: "societe-generale", name: "Société Générale", status: "to-confirm" },
  { id: "proparco", name: "PROPARCO", status: "to-confirm" },
  { id: "bank-of-africa", name: "Bank of Africa", status: "to-confirm" },
  { id: "ecobank", name: "Ecobank", status: "to-confirm" },
  { id: "standard-chartered", name: "Standard Chartered", status: "to-confirm" },
  { id: "afc", name: "AFC", fullName: "Africa Finance Corporation", status: "to-confirm" },
];

export const PARTNERS_NOTE =
  "… et un réseau mondial d’investisseurs et d’institutions financières.";
