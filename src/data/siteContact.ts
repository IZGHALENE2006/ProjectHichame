// Remplacer ces exemples par les coordonnées du bureau, puis passer
// isPlaceholder à false pour activer les liens email et téléphone.
// Les icônes sociales deviennent des liens dès qu’une URL est renseignée.
export const siteContact = {
  isPlaceholder: true,
  // Numéro WhatsApp du formulaire Contact, avec indicatif international.
  // Exemple de format : 212 suivi des 9 chiffres, sans le 0 national.
  // Laisser vide jusqu’à l’ajout du vrai numéro.
  whatsappNumber: '',
  email: 'ha.ingenieurs@gmail.com',
  phones: [
  
    { label: 'Mobile', number: '+212 6 42 41 05 83' },
    { label: 'Mobile', number: '+212 6 99 21 37 64' },
  ],
  address: ' AV TARIQ IBN ZIAD , IMM N, APPT. 1, TEMARA',
  openingHours: 'Lun–Ven : 08h00–17h30',
  socials: {
    linkedin: '',
    whatsapp: '',
    instagram: '',
    facebook: '',
  },
}
