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
  coverImage?: ExperienceImage
  keyFigure?: { label: string; value: string }
  projectType: string
  building: string
  location?: string
  missions: string[]
  images: ExperienceImage[]
}

// Ajouter les prochaines expériences ici, avec leurs propres images et missions.
export const experienceProjects: ExperienceProject[] = [
  {
    id: 'photovoltaique-50-kwc',
    title: 'Étude de génie civil – Étude de stabilité',
    category: 'Génie civil · Photovoltaïque',
    description: 'Réalisation d’une étude de stabilité structurelle d’une toiture existante destinée à accueillir une installation photovoltaïque de 50 kWc. Évaluation de la capacité portante de la structure et vérification de sa résistance aux charges permanentes et aux sollicitations climatiques. Établissement des conclusions techniques afin de garantir la sécurité et la stabilité de la toiture avant l’installation des équipements photovoltaïques.',
    coverImage: { src: '/image_project_exprince/nw_image.jpeg', title: 'Vue de la toiture photovoltaïque', shortTitle: 'Le projet', alt: 'Trois rangées de panneaux photovoltaïques sur la toiture d’un bâtiment.', width: 1080, height: 505 },
    keyFigure: { label: 'Puissance totale', value: '50 kWc' },
    projectType: 'Installation photovoltaïque',
    building: 'Bâtiment existant',
    missions: ['Étude de faisabilité structurelle', 'Établissement des notes de calcul'],
    images: [
      { src: '/image_project_exprince/nw_image.jpeg', title: 'Vue de la toiture photovoltaïque', shortTitle: 'Le projet', alt: 'Trois rangées de panneaux photovoltaïques sur la toiture d’un bâtiment.', width: 1080, height: 505 },
      { src: '/image_project_exprince/img2.png', title: 'Plan de la structure existante', shortTitle: 'Le plan', alt: 'Plan du bâtiment existant avec les poutres, les poteaux et les cotes.', width: 980, height: 494 },
      { src: '/image_project_exprince/img3.png', title: 'Modèle de la structure', shortTitle: 'Le modèle', alt: 'Modèle numérique de la structure du bâtiment, avec ses éléments représentés en couleurs.', width: 434, height: 267 },
      { src: '/image_project_exprince/img4.png', title: 'Représentation des charges', shortTitle: 'Les charges', alt: 'Vue du modèle de calcul avec les charges appliquées sur la structure.', width: 1485, height: 780 },
      { src: '/image_project_exprince/img5.png', title: 'Visualisation des résultats de calcul', shortTitle: 'Les calculs', alt: 'Diagrammes de résultats de calcul représentés sur le modèle de la structure.', width: 1567, height: 842 },
    ],
  },
  {
    id: 'hangar-ain-jawhara',
    title: 'ÉTUDE DE GÉNIE CIVIL ET DE STRUCTURE',
    category: 'Génie civil · Étude de structure',
    description: 'Étude technique et structurelle pour la construction d’un hangar industriel à charpente métallique d’environ 1 996 m², situé à Aïn Jawhara, commune de Tiflet, province de Khémisset.',
    coverImage: { src: '/imageProject2/phto_card .jpeg', title: 'Vue du hangar', shortTitle: 'Le projet', alt: 'Vue extérieure d’un hangar industriel.', width: 1600, height: 900 },
    keyFigure: { label: 'Superficie (environ)', value: '1 996 m²' },
    projectType: 'Construction d’un hangar',
    building: 'Charpente métallique',
    location: 'Aïn Jawhara · Commune de Tiflet · Province de Khémisset',
    missions: ['Étude de génie civil et de structure'],
    images: [
      { src: '/imageProject2/1.jpeg', title: 'Vue d’ensemble du hangar', shortTitle: 'Le projet', alt: 'Perspective du projet de hangar à Aïn Jawhara avec ses façades, sa toiture et ses aménagements extérieurs.', width: 637, height: 469 },
      { src: '/imageProject2/2.jpeg', title: 'Élévation principale', shortTitle: 'Entrée', alt: 'Élévation du hangar montrant l’entrée principale et les ouvertures de la façade.', width: 984, height: 411 },
      { src: '/imageProject2/3.jpeg', title: 'Élévation latérale', shortTitle: 'Profil', alt: 'Élévation latérale du hangar avec son bardage et ses ouvertures.', width: 903, height: 369 },
      { src: '/imageProject2/4.jpeg', title: 'Élévation arrière', shortTitle: 'Arrière', alt: 'Élévation arrière du hangar montrant deux portes et les versants de la toiture.', width: 928, height: 375 },
      { src: '/imageProject2/5.jpeg', title: 'Modèle de la structure', shortTitle: 'Modèle', alt: 'Modèle de la charpente du hangar avec les éléments de structure représentés en couleurs.', width: 703, height: 406 },
      { src: '/imageProject2/6.jpeg', title: 'Charpente métallique', shortTitle: 'Ossature', alt: 'Vue en perspective des portiques et des contreventements de la charpente métallique du hangar.', width: 881, height: 480 },
      { src: '/imageProject2/7.jpeg', title: 'Résultats du modèle de calcul', shortTitle: 'Calculs', alt: 'Résultats numériques représentés sur le modèle de calcul de la structure du hangar.', width: 1026, height: 614 },
      { src: '/imageProject2/8.jpeg', title: 'Coupe d’un portique', shortTitle: 'Portique', alt: 'Dessin d’un portique du hangar montrant les poteaux, les éléments de toiture et leurs repères.', width: 750, height: 383 },
    ],
  },
  {
    id: 'eclairage-interieur-hangar',
    title: 'Étude de génie électrique – Étude d’éclairage intérieur d’un hangar industriel',
    category: 'Génie électrique · Éclairage intérieur',
    description: 'Réalisation d’une étude photométrique pour la conception et l’optimisation du système d’éclairage intérieur d’un hangar industriel, conformément aux exigences techniques et aux normes en vigueur.',
    coverImage: { src: '/image_project3/photo_card.jpeg', title: 'Vue du hangar', shortTitle: 'Le projet', alt: 'Vue extérieure d’un hangar industriel.', width: 1600, height: 900 },
    projectType: 'Hangar industriel',
    building: 'Éclairage intérieur',
    missions: ['Étude photométrique de l’éclairage intérieur'],
    images: [
      { src: '/image_project3/1.jpeg', title: 'Plan photométrique et courbes d’éclairement', shortTitle: 'Plan', alt: 'Plan photométrique du hangar avec courbes d’éclairement.', width: 1600, height: 835 },
      { src: '/image_project3/2.jpeg', title: 'Implantation des luminaires en 3D', shortTitle: 'Implantation', alt: 'Vue 3D de l’implantation des luminaires dans le hangar.', width: 1599, height: 833 },
      { src: '/image_project3/3.jpeg', title: 'Vue intérieure de l’éclairage', shortTitle: 'Intérieur', alt: 'Vue 3D de l’éclairage intérieur du hangar.', width: 1600, height: 837 },
      { src: '/image_project3/4.jpeg', title: 'Simulation de l’éclairement', shortTitle: 'Simulation', alt: 'Simulation de l’éclairement intérieur représentée en fausses couleurs.', width: 1600, height: 838 },
      { src: '/image_project3/5.jpeg', title: 'Plan d’implantation des luminaires', shortTitle: 'Luminaires', alt: 'Plan d’implantation des luminaires du hangar.', width: 540, height: 496 },
      { src: '/image_project3/6.jpeg', title: 'Récapitulatif de l’étude', shortTitle: 'Étude', alt: 'Récapitulatif de l’étude d’éclairage et plan utile.', width: 606, height: 707 },
      { src: '/image_project3/7.jpeg', title: 'Répartition de l’éclairement', shortTitle: 'Éclairement', alt: 'Carte en fausses couleurs et maillage des valeurs d’éclairement.', width: 606, height: 707 },
      { src: '/image_project3/8.jpeg', title: 'Plan et courbes isophotes', shortTitle: 'Isophotes', alt: 'Plan utile et courbes isophotes de l’étude photométrique.', width: 606, height: 707 },
    ],
  },
]
