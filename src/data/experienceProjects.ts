export interface ExperienceImage {
  src: string
  title: string
  shortTitle: string
  alt: string
  width: number
  height: number
}

export interface ExperienceProject {
  id: string
  title: string
  category: string
  description: string
  power: string
  building: string
  missions: string[]
  images: ExperienceImage[]
}

// Ajouter les prochaines expériences ici, avec leurs propres images et missions.
export const experienceProjects: ExperienceProject[] = [
  {
    id: 'photovoltaique-50-kwc',
    title: 'Un projet solaire, une étude structurelle.',
    category: 'Génie civil · Photovoltaïque',
    description: 'Étude de faisabilité structurelle et établissement des notes de calcul pour une installation photovoltaïque d’une puissance totale de 50 kWc sur un bâtiment existant.',
    power: '50 kWc',
    building: 'Bâtiment existant',
    missions: ['Étude de faisabilité structurelle', 'Établissement des notes de calcul'],
    images: [
      { src: '/image_project_exprince/img1.png', title: 'Vue du projet photovoltaïque', shortTitle: 'Le projet', alt: 'Vue de la toiture avec trois rangées de panneaux photovoltaïques.', width: 1367, height: 435 },
      { src: '/image_project_exprince/img2.png', title: 'Plan de la structure existante', shortTitle: 'Le plan', alt: 'Plan du bâtiment existant avec les poutres, les poteaux et les cotes.', width: 980, height: 494 },
      { src: '/image_project_exprince/img3.png', title: 'Modèle de la structure', shortTitle: 'Le modèle', alt: 'Modèle numérique de la structure du bâtiment, avec ses éléments représentés en couleurs.', width: 434, height: 267 },
      { src: '/image_project_exprince/img4.png', title: 'Représentation des charges', shortTitle: 'Les charges', alt: 'Vue du modèle de calcul avec les charges appliquées sur la structure.', width: 1485, height: 780 },
      { src: '/image_project_exprince/img5.png', title: 'Visualisation des résultats de calcul', shortTitle: 'Les calculs', alt: 'Diagrammes de résultats de calcul représentés sur le modèle de la structure.', width: 1567, height: 842 },
    ],
  },
]
