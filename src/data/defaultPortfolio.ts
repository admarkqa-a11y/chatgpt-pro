import type { PortfolioData } from '../types';

export const defaultPortfolio: PortfolioData = {
  name: 'Alex Morgan',
  role: 'Creative Developer & 3D Artist',
  location: 'London, United Kingdom',
  email: 'hello@alexmorgan.design',
  website: 'alexmorgan.design',
  bio: 'I build thoughtful digital experiences where design, motion, and technology meet. I turn ambitious ideas into expressive products for people and the planet.',
  availability: 'Available for select projects',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  skills: ['Creative direction', 'Three.js', 'React', 'WebGL', 'Interaction design', 'Motion', 'Brand systems', 'Prototyping'],
  projects: [
    {
      id: 'project-1',
      title: 'Forma — Objects for living',
      category: 'Digital experience',
      description: 'An immersive product experience for a modern furniture studio, built around tactile motion and editorial storytelling.',
      url: 'https://example.com',
      year: '2026',
    },
    {
      id: 'project-2',
      title: 'New Ritual — Future wellness',
      category: 'Brand & web',
      description: 'A visual identity and digital home for a wellness brand bringing a calmer rhythm to everyday routines.',
      url: 'https://example.com',
      year: '2025',
    },
    {
      id: 'project-3',
      title: 'Orbit — Spatial experiments',
      category: 'WebGL / 3D',
      description: 'A collection of playful spatial studies exploring light, material, and the relationship between form and movement.',
      url: 'https://example.com',
      year: '2025',
    },
  ],
  accent: '#b7f36b',
  scene: 'torus',
};
