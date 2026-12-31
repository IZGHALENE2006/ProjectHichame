export const structureSlides = [
  { src: '/images_Statique/img1.png', title: 'Modélisation d’une structure en béton armé', alt: 'Modèle de calcul d’un bâtiment courbe en béton armé' },
  { src: '/images_Statique/img2.png', title: 'Planchers, voiles et éléments porteurs', alt: 'Modèle tridimensionnel de planchers et de voiles porteurs' },
  { src: '/images_Statique/img3.png', title: 'Ossature et charpente métallique', alt: 'Modèle de calcul d’une ossature métallique avec ses poutres et poteaux' },
  { src: '/images_Statique/img4.png', title: 'Analyse d’une structure métallique', alt: 'Modélisation d’une structure métallique à plusieurs niveaux' },
  { src: '/images_Statique/img5.png', title: 'Conception d’une charpente industrielle', alt: 'Modèle de charpente métallique avec contreventements et fondations' },
  { src: '/images_Statique/img6.jpg', title: 'Suivi d’exécution sur chantier', alt: 'Montage des poteaux et de la charpente métallique sur un chantier' },
  { src: '/images_Statique/img7.gif', title: 'Conception et assemblages métalliques', alt: 'Présentation des éléments et assemblages d’une construction métallique' },
  { src: '/images_Statique/img8.gif', title: 'Modélisation d’une structure industrielle', alt: 'Modèle de calcul d’un bâtiment industriel de grande longueur' },
]

export type CivilService = {
  id: 'structures' | 'thermique' | 'acoustique'
  number: string
  navTitle: string
  subtitle: string
  icon: 'building' | 'thermometer' | 'sound'
  title: string
  introduction: string[]
  interventions?: string[]
  prestations: { title: string; description: string }[]
  image?: { src: string; alt: string; caption: string }
  commitment: { title: string; paragraphs: string[]; ambition?: string }
}

export const civilServices: CivilService[] = [
  {
    id: 'structures', number: '01', navTitle: 'Structures', subtitle: 'Stabilité & durabilité', icon: 'building',
    title: 'Ingénierie des structures',
    introduction: [
      'Notre bureau d’études techniques spécialisé en ingénierie des structures accompagne les maîtres d’ouvrage, architectes et professionnels du bâtiment à chaque étape de leurs projets, de la conception initiale jusqu’au suivi et à la réception des travaux.',
      'Nous assurons la réalisation des études de structures en béton armé, charpentes métalliques et structures en bois, comprenant le dimensionnement, les calculs de stabilité, la vérification de la sécurité structurelle ainsi que l’élaboration des plans de coffrage et de ferraillage et des plans d’exécution.',
      'Grâce à notre expertise technique et à notre approche rigoureuse, nous intervenons sur des projets résidentiels, tertiaires et industriels, en proposant des solutions fiables, optimisées et conformes aux exigences techniques et réglementaires.',
    ],
    interventions: [
      'Élaboration des études de conception structurelle aux différentes phases APS, APD et DCE',
      'Calcul et dimensionnement des structures',
      'Modélisation et analyse structurelle 3D',
      'Descente de charges et calculs de stabilité au vent et aux actions sismiques',
      'Études et dimensionnement des fondations',
      ' Élaboration des plans d’exécution pour l’ensemble des phases d’études ',
      'Établissement du Cahier des Prescriptions Spéciales (CPS) et des documents techniques relatifs au lot gros œuvre et à la structure',
      'Assistance technique et suivi d’exécution',
    ],
    prestations: [
      { title: 'Études et calculs de structures', description: 'Analyse statique, dimensionnement et vérification de la stabilité des ouvrages.' },
      { title: 'Plans d’exécution', description: 'Élaboration des plans de coffrage, de ferraillage et de détails constructifs en béton armé, ainsi que des plans de structures métalliques et en bois.' },
      { title: 'Dynamique des structures', description: 'Études du comportement dynamique des ouvrages et vérifications de leur résistance aux sollicitations sismiques.' },
      { title: 'Réhabilitation et transformation', description: 'Études structurelles pour les rénovations, extensions, surélévations et aménagements de combles.' },
      { title: 'Conseil et expertise technique', description: 'Accompagnement dans le choix des systèmes porteurs, des matériaux et des solutions constructives.' },
      { title: 'Études de faisabilité', description: 'Évaluation de la faisabilité structurelle des projets et analyse des contraintes techniques.' },
      { title: 'Suivi et supervision des travaux', description: 'Contrôle de la conformité de l’exécution aux études et aux plans techniques.' },
      { title: 'Coordination santé et sécurité', description: 'Contribution à la prévention des risques et à la sécurité sur les chantiers.' },
    ],
    commitment: {
      title: 'Notre engagement',
      paragraphs: [
        'Nous mettons notre savoir-faire en ingénierie structurelle au service de la sécurité, de la fiabilité et de la pérennité des constructions.',
        'Chaque projet fait l’objet d’une approche rigoureuse, associant précision des calculs, maîtrise des techniques constructives et optimisation des ressources.',
      ],
      ambition: 'Concevoir des structures sûres, stables et durables, en conciliant performance technique, efficacité économique et qualité architecturale.',
    },
  },
  {
    id: 'thermique', number: '02', navTitle: 'Thermique', subtitle: 'Confort & énergie', icon: 'thermometer',
    title: 'Isolation thermique, conseil et efficacité énergétique',
    introduction: [
      'Nous réalisons des études techniques en isolation thermique et efficacité énergétique visant à optimiser les performances énergétiques des bâtiments, à réduire les consommations d’énergie et à améliorer le confort thermique des occupants.',
      'Nos prestations comprennent l’analyse des caractéristiques thermiques des bâtiments, l’évaluation des besoins énergétiques et la conception de solutions adaptées aux exigences de chaque projet, qu’il soit résidentiel, tertiaire ou industriel.',
    ],
    interventions: [
      'Études d’isolation thermique des bâtiments.',
      'Analyse des performances énergétiques de l’enveloppe du bâtiment.',
      'Évaluation des déperditions thermiques et des besoins énergétiques.',
      'Étude de l’isolation des murs, toitures, planchers et façades.',
      'Conseil sur le choix des matériaux et systèmes d’isolation thermique.',
      'Optimisation de l’efficacité énergétique des bâtiments.',
      'Préconisations pour la réduction des consommations énergétiques.',
      'Études d’amélioration du confort thermique été comme hiver.',
      'Élaboration de rapports techniques et recommandations d’optimisation énergétique.',
    ],
    prestations: [
      { title: 'Études thermiques et énergétiques', description: 'Analyse du comportement thermique des bâtiments et évaluation de leurs performances énergétiques.' },
      { title: 'Isolation thermique', description: 'Conception et dimensionnement des solutions d’isolation des murs, toitures, planchers et façades afin de limiter les transferts de chaleur.' },
      { title: 'Conseil en efficacité énergétique', description: 'Accompagnement dans le choix des matériaux, équipements et solutions techniques permettant d’optimiser la consommation énergétique.' },
      { title: 'Protection contre l’humidité', description: 'Analyse des risques de condensation, étude de la diffusion de la vapeur d’eau et prévention des désordres liés à l’humidité.' },
      { title: 'Optimisation du confort thermique', description: 'Amélioration du confort intérieur en été comme en hiver, avec une réduction des besoins en chauffage et en climatisation.' },
      { title: 'Performance énergétique des bâtiments', description: 'Recommandations techniques visant à réduire les consommations énergétiques et à améliorer la qualité environnementale des constructions.' },
    ],
    image: {
      src: '/images_Isolation%20thermique/newphto.png',
      alt: 'Coupe d’une maison illustrant l’isolation thermique et les flux d’air chaud et froid',
      caption: 'Une enveloppe pensée pour le confort, en toute saison.',
    },
    commitment: {
      title: 'Notre objectif',
      paragraphs: [
        'Améliorer la performance énergétique des bâtiments, réduire durablement les coûts de consommation et garantir un confort thermique optimal tout en contribuant à la préservation de l’environnement.',
      ],
    },
  },
  {
    id: 'acoustique', number: '03', navTitle: 'Acoustique', subtitle: 'Sérénité & bien-être', icon: 'sound',
    title: 'Isolation phonique et acoustique',
    introduction: [
      'Nous réalisons des études techniques en isolation phonique et acoustique visant à améliorer le confort sonore des bâtiments et à garantir une maîtrise optimale des nuisances sonores.',
      'Nos prestations comprennent l’analyse des performances acoustiques, l’évaluation des sources de bruit et la conception de solutions adaptées aux exigences de chaque projet, qu’il soit résidentiel, tertiaire ou industriel.',
    ],
    interventions: [
      'Études d’isolation acoustique des bâtiments.',
      'Analyse et réduction des nuisances sonores.',
      'Étude de l’isolation phonique des murs, planchers, plafonds et cloisons.',
      'Dimensionnement des solutions de correction acoustique.',
      'Études acoustiques des locaux techniques et des espaces industriels.',
      'Préconisation des matériaux et systèmes d’isolation adaptés.',
      'Vérification de la conformité aux exigences acoustiques et réglementaires.',
      'Élaboration des rapports techniques et des prescriptions d’exécution.',
    ],
    prestations: [
      { title: 'Études acoustiques', description: 'Analyse et évaluation des performances acoustiques des bâtiments et identification des sources de nuisances sonores.' },
      { title: 'Isolation phonique', description: 'Conception de solutions d’isolation contre les bruits aériens et les bruits d’impact pour les murs, les planchers, les plafonds et les cloisons.' },
      { title: 'Correction acoustique', description: 'Optimisation du confort sonore dans les espaces résidentiels, professionnels, commerciaux et industriels.' },
      { title: 'Protection contre les nuisances sonores', description: 'Réduction de la transmission du bruit provenant de l’extérieur, des équipements techniques et des locaux voisins.' },
      { title: 'Conseil et expertise', description: 'Accompagnement dans le choix des matériaux et des systèmes acoustiques adaptés à chaque projet.' },
      { title: 'Conformité technique', description: 'Recommandations visant à répondre aux exigences acoustiques et aux bonnes pratiques de construction.' },
    ],
    image: {
      src: '/images_Isolation%20phonique%20et%20acoustique/newimage.png',
      alt: 'Façade de bâtiment avec isolation visible autour des fenêtres',
      caption: 'Des solutions pour un environnement sonore maîtrisé.',
    },
    commitment: {
      title: 'Notre objectif',
      paragraphs: [
        'Garantir un environnement sonore confortable, maîtrisé et adapté à la destination de chaque espace.',
      ],
    },
  },
]
