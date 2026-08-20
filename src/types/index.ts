/**
 * Central type definitions for the Olumerium Finance site.
 * Shapes are designed to be extensible so that a CMS or backend
 * can later be plugged in without changing consuming components.
 */

export interface CompanyAddress {
  street: string;
  district: string;
  city: string;
  country: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  group: string;
  groupUrl: string;
  tagline: string;
  taglineLines: string[];
  positioning: string;
  description: string;
  ceoName: string;
  ceoTitle: string;
  prospectusEdition: string;
  address: CompanyAddress;
  phones: string[];
  email: string;
  website: string;
}

export interface KeyStat {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

/** One of the seven financial solutions. Fields beyond the essentials
 * are optional so pages degrade gracefully until content is confirmed
 * and supplied by the client. */
export interface FinancialSolution {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  expertise: string[];
  approach: string[];
  needs: string[];
  sectors: string[];
  icon: string;
}

export interface Sector {
  id: string;
  number: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
}

export interface CoreValue {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface ApproachStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface Pillar {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface Commitment {
  id: string;
  title: string;
  icon: string;
}

export type PartnerStatus = "confirmed" | "to-confirm";

export interface Partner {
  id: string;
  name: string;
  fullName?: string;
  status: PartnerStatus;
}

export interface NavLink {
  label: string;
  href: string;
}
