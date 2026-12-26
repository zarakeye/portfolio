/** Les sections de la page, dans l'ordre : elles donnent le menu et le titre de chaque section. */
export const SECTIONS = [
  { id: 'projets', title: 'Projets' },
  { id: 'parcours', title: 'Parcours' },
  { id: 'competences', title: 'Compétences' },
  { id: 'contact', title: 'Contact' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
