export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  headline: string;
  intro: string;
  about: string[];
  availability: string;
  linkedin: string;
  email: string;
  phone: string;
  contactLinks: ContactLink[];
}

export interface Fact {
  value: string;
  label: string;
}

export interface Role {
  title: string;
  period: string;
}

export interface Experience {
  id: string;
  organization: string;
  location: string;
  period: string;
  /** Most recent role first. */
  roles: Role[];
  summary: string;
  highlights: { label: string; text: string }[];
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export interface FieldNote {
  id: string;
  title: string;
  problem: string;
  approach: string;
  takeaway: string;
  technologies: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  note?: string;
}

export interface PortfolioData {
  profile: Profile;
  facts: Fact[];
  experience: Experience[];
  /** The first entry is the core practice and is shown larger. */
  capabilities: Capability[];
  learning: { text: string; technologies: string[] };
  fieldNotes: FieldNote[];
  education: EducationItem[];
}
