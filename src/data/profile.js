/**
 * Données du profil – Baklioun ESSAID
 * Uniquement ce qui ne dépend pas de la langue (nom, liens, images, technologies des projets).
 * Tous les textes affichés (FR / EN) sont dans translations.js.
 */

export default {
  name: 'Baklioun ESSAID',
  contact: {
    email: 'bakliounessaid25@gmail.com',
    location: 'Paris',
    linkedin: 'https://www.linkedin.com/in/baklioun-essaid',
    github: 'https://github.com/bakliounsaid',
    cv: 'https://drive.google.com/file/d/1YQvKZMgiBV7ogVRd9x3FKiGZ3ugMy5Gn/view?usp=drive_link',
  },
  // Titres, descriptions courtes et détaillées : translations.js → projects[id]
  // La première image sert de vignette dans la grille des projets.
  projects: [
    {
      id: 'correxia',
      images: ['/images/correxia.png'],
      technologies: ['TypeScript', 'React', 'Next.js', 'OCR', 'API OpenAI'],
    },
    {
      id: 'nft-landing',
      images: ['/images/nft-landing.png'],
      technologies: ['Next.js', 'React', 'NFT'],
    },
    {
      id: 'curtain-rdv',
      images: ['/images/curtain-app.png', '/images/curtain-app-rdv.webp', '/images/curtain-app-products.webp'],
      technologies: ['Laravel', 'Livewire', 'MySQL'],
    },
    {
      id: 'football-club',
      images: ['/images/football-club.png'],
      technologies: ['Laravel', 'Livewire', 'PHP', 'MySQL'],
    },
  ],
}
