type PageSeo = {
  title: string
  description: string
}

export const pageSeo: Record<string, PageSeo> = {
  '/': {
    title: 'Bureau d’études techniques au Maroc',
    description:
      'H&A Ingénieure accompagne particuliers et entreprises au Maroc dans leurs projets de bâtiment. Découvrez nos études de structure et d’électricité.',
  },
  '/services': {
    title: 'Études techniques du bâtiment',
    description:
      'Retrouvez les prestations de structure, d’isolation et d’électricité selon les besoins de votre bâtiment.',
  },
  '/services/civil': {
    title: 'Études de structure et béton armé',
    description:
      'Pour une construction, une extension ou une surélévation, notre équipe étudie la structure et prépare les plans adaptés au projet.',
  },
  '/services/electrique': {
    title: 'Études électriques du bâtiment',
    description:
      'Du bilan de puissance aux plans de distribution, nous dimensionnons les installations électriques et étudions les réseaux de communication du bâtiment.',
  },
  '/experiences': {
    title: 'Études de structure : photovoltaïque et hangar',
    description:
      'Découvrez nos études de faisabilité : toiture photovoltaïque de 50 kWc et hangar d’environ 1 996 m² à Aïn Jawhara, commune de Tiflet, province de Khémisset.',
  },
  '/contact': {
    title: 'Contact et demande de devis',
    description:
      'Contactez notre bureau basé à Témara. Indiquez la ville du projet, le type de bâtiment et l’étude souhaitée pour préparer votre demande de devis.',
  },
  '/recrutement': {
    title: 'Stages et candidatures spontanées',
    description:
      'Ingénieurs, techniciens et stagiaires peuvent présenter leur parcours et transmettre une candidature spontanée.',
  },
}
