import { CONSTRUCTION_PROJECTS } from '../data/company';

// TODO: [PLACEHOLDER] Populate verified Realtor property objects when supplied by the client.
export const fallbackProperties = [];

// Backed directly by verified Construction projects from client/src/data/company.js
export const fallbackProjects = CONSTRUCTION_PROJECTS.map((project) => ({
  ...project,
  _id: project.id,
  category: project.statusLabel,
  clientName: project.client,
}));

// TODO: [PLACEHOLDER] Add verified client testimonials only if supplied by the client.
export const fallbackTestimonials = [];
