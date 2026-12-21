export interface CustomCard {
  id: string
  name: string
  image: string
}

const CARD_FILES = [
  '1-Insoumis',
  '2-Antifa',
  '3-Rima Hassan',
  '4-Antoine Léaument',
  '5-17 Octobre',
  '6-Bally Bagayoko',
  '7-Mathilde Panot',
  '8-Jai deux passions',
  '9-Louis Boyard.1',
  '10-Raphaël Arnault Jeune Garde',
  '11-LAvenir en Commun',
  '12-Manuel Bompard',
  '13-Clémence Guetté',
  '14-La Camaraderie',
  '15-David Guiraud Roi du Nord',
  '16-Mélenchon le Vieux',
]

export const CARDS: CustomCard[] = CARD_FILES.map((file) => ({
  id: file,
  name: file.replace(/^\d+-/, '').replace(/\.1$/, ''),
  image: encodeURI(`${import.meta.env.BASE_URL}LFI-cards/${file}.png`),
}))
