// Shapes des contenus i18n récupérés via t(..., { returnObjects: true }).

export type StatItem = { value: string; label: string };

export type ServiceItem = {
  key: string;
  title: string;
  description: string;
  bullets: string[];
};

export type ProcessStep = { step: string; title: string; description: string };

export type ParcoursItem = {
  key: string;
  period: string;
  type: string;
  place: string;
  role: string;
  description: string;
};

export type TestimonialItem = {
  key: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  color: string;
};

export type FaqItem = { question: string; answer: string };

export type LegalSection = { heading: string; body: string };

export type ProjectText = {
  title: string;
  category: string;
  role: string;
  description: string;
  overview: string;
};
