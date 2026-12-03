/**
 * Données du CV / profil – Baklioun ESSAID
 * Toutes les données affichées dans le portfolio proviennent d’ici.
 */

export default {
  hero: {
    name: 'Baklioun ESSAID',
    role: 'Ingénieur Tech & IA',
    tagline: 'Étudiant HETIC Bac+5 et développeur full-stack, je conçois des applications web et des solutions d\'IA qui automatisent les tâches répétitives.',
  },
  about: {
    summary: 'Étudiant en 5ème année à HETIC (Expert en Transformation Digitale, Bac+5) et développeur full-stack, je conçois des applications web et des solutions d\'IA qui automatisent les tâches répétitives. Je développe avec Laravel, Java Spring Boot et Python. J\'ai livré 2 plateformes web en équipe chez FB-Technologies, des projets clients en autoentrepreneur et correxia, une application IA de correction de copies. Je cherche une alternance ou un stage alterné (2 semaines en entreprise pour 1 semaine à l\'école).',
    highlights: [],
  },
  contact: {
    email: 'bakliounessaid25@gmail.com',
    location: 'Paris',
    linkedin: 'https://www.linkedin.com/in/baklioun-essaid',
    github: 'https://github.com/bakliounsaid',
    cv: 'https://drive.google.com/file/d/1YQvKZMgiBV7ogVRd9x3FKiGZ3ugMy5Gn/view?usp=drive_link',
  },
  skills: {
    backend: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Laravel', 'CodeIgniter', 'PHP', 'API REST'],
    frontend: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Livewire'],
    databases: ['SQL', 'MySQL', 'PostgreSQL', 'SQLite'],
    tools: ['Git', 'Docker', 'Déploiement & maintenance', 'Sécurité & performance'],
    ai: ['LLM', 'API OpenAI', 'Prompt engineering', 'OCR', 'n8n', 'Make', 'Zapier', 'Python', 'FastAPI'],
    management: ['Pilotage de projet', 'Méthodes Agile', 'Scrum'],
  },
  experience: [
    {
      title: 'Chef de projet & développeur – Application IA de correction de copies',
      company: 'Projet HETIC',
      period: '2026',
      location: 'France',
      description: 'J\'ai piloté et développé correxia, une application IA de correction automatique de copies : j\'ai cadré le besoin, choisi l\'OCR et l\'API OpenAI, conçu l\'architecture, puis développé et testé la solution jusqu\'à sa mise en ligne.',
      stack: 'TypeScript, React, Next.js, OCR, API OpenAI',
    },
    {
      title: 'Développeur web',
      company: 'Autoentrepreneur',
      period: '2024 – 2025',
      location: 'Algérie',
      description: 'J\'ai livré 2 projets clients de bout en bout, dont chaimarideaux.com, le site d\'une entreprise de montage de rideaux, avec 3 modules : prise de rendez-vous, catalogue et panier, dashboard d\'administration. J\'ai assuré l\'analyse du besoin, le cahier des charges, la conception, le développement, les tests, le déploiement et le suivi client, puis corrigé et amélioré le site en continu.',
      stack: 'Laravel, Livewire, MySQL, JavaScript',
    },
    {
      title: 'Développeur Back-end',
      company: 'FB-Technologies',
      period: '2021 – 2024',
      location: 'Algérie',
      description: 'J\'ai participé pendant 3 ans, en équipe et en sprints, au développement de 2 plateformes web : une plateforme de livraison (commandes, suivi des courses en temps réel) et une plateforme VTC (mise en relation chauffeurs-clients, gestion des trajets). J\'ai conçu et optimisé les bases de données, développé des APIs REST et des intégrations tierces, du développement à la maintenance.',
      stack: 'PHP, Laravel, Livewire, MySQL',
    },
    {
      title: 'Stagiaire Développeur Web',
      company: 'CDTA',
      period: '2019',
      location: 'Algérie',
      description: 'J\'ai développé des applications web (CodeIgniter, Bootstrap 4) et une application de visioconférence temps réel multi-utilisateurs.',
      stack: 'WebRTC, Node.js, MySQL, Ajax',
    },
    {
      title: 'Enseignant informatique',
      company: 'Collège',
      period: '2019',
      location: 'Algérie',
      description: 'J\'ai enseigné l\'informatique bureautique (Word, Excel, PowerPoint) au cycle moyen.',
    },
  ],
  projects: [
    {
      id: 'correxia',
      title: 'Correxia',
      description: 'Application IA de correction automatique de copies d\'examens, avec OCR et API OpenAI. Projet HETIC, 2026. TypeScript, React, Next.js.',
      fullDescription: 'I developed Correxia, an AI-assisted platform for science teachers to automatically correct handwritten exam papers. The system uses OCR to read students\' handwritten answers, then analyzes them against the teacher\'s grading rubric while keeping the teacher in control of final validation. Built with TypeScript, React and Next.js, using OCR and the OpenAI API, the platform helps educators save significant time on grading while maintaining accuracy and pedagogical oversight. Key features include: upload and processing of handwritten exam sheets via OCR; rubric-based automated analysis for scientific subjects; teacher review workflow with final validation and decision; and a modern, responsive interface for schools and educators. This project demonstrates my ability to combine AI/OCR technologies with full-stack development to solve real educational challenges.',
      image: '/images/correxia.png',
      images: ['/images/correxia.png'],
      technologies: ['TypeScript', 'React', 'Next.js', 'OCR', 'API OpenAI'],
    },
    {
      id: 'nft-landing',
      title: 'NFT Landing',
      description: 'Site vitrine pour l\'exposition d\'une œuvre d\'art numérique, avec mint NFT. Next.js.',
      fullDescription: 'I designed and developed NFT Landing, an elegant showcase website built with Next.js to present and exhibit a digital artwork. The site offers an immersive, premium experience with a dark aesthetic and gold accents, guiding visitors through the artwork\'s story and enabling NFT minting. Key features include: a refined landing page with hero section and artistic messaging; navigation for story and contact; multilingual support (FR/EN); and a Mint call-to-action for acquiring the digital artwork. This project demonstrates my ability to create visually striking front-end experiences with Next.js, tailored to the art and NFT space.',
      image: '/images/nft-landing.png',
      images: ['/images/nft-landing.png'],
      technologies: ['Next.js', 'React', 'NFT'],
    },
    {
      id: 'curtain-rdv',
      title: 'Application rideaux & RDV',
      description: 'Prise de rendez-vous en ligne et e-commerce pour une entreprise de rideaux. Laravel & Livewire.',
      fullDescription: 'I worked on the design and development of a full-featured appointment booking and e-commerce web application for a curtain installation company. The platform allows customers to schedule installation appointments online, browse available curtain products, and purchase items directly through the application. The system was built using Laravel and Livewire, enabling a dynamic, reactive user experience with real-time interactions and minimal page reloads. Beyond core booking and sales features, I implemented order management workflows, customer data handling, and admin-side tools to help the business manage appointments, products, and orders efficiently. I also integrated local delivery solutions in Algeria, ensuring that online purchases could be shipped reliably while respecting local logistics constraints and payment workflows. From a business perspective, this solution helped the company automate manual processes, reduce scheduling errors, expand its sales channels, and offer a modern digital experience to its customers. This project demonstrates my ability to analyze real-world business needs, design scalable backend-driven systems, and deliver practical, high-impact solutions using modern web technologies.',
      image: '/images/curtain-app.png',
      images: ['/images/curtain-app.png', '/images/curtain-app-rdv.webp', '/images/curtain-app-products.webp'],
      technologies: ['Laravel', 'Livewire', 'MySQL'],
    },
    {
      id: 'football-club',
      title: 'Football Club',
      description: 'Plateforme de gestion pour club de football : joueurs, entraînements, matchs. Laravel, Livewire, PHP.',
      fullDescription: 'I worked on the development of a comprehensive management platform for a football team, designed to centralize and manage all club-related information. The platform enables staff members to manage players, organize training sessions, schedule matches, and track all essential data related to the club\'s activities in one centralized system. The solution was developed using Laravel, Livewire, and PHP, allowing real-time interactions and a smooth user experience for coaches and administrators without full page reloads. Key features include player profiles, training and attendance management, match scheduling, and administrative tools to ensure accurate and up-to-date information across the club. From an operational standpoint, the platform helps the coaching and management staff reduce manual work, improve organization, and gain better visibility into player development and team performance. This project highlights my ability to analyze domain-specific needs, design structured backend systems, and build practical management tools that support real-world sports operations.',
      image: '/images/football-club.png',
      images: ['/images/football-club.png'],
      technologies: ['Laravel', 'Livewire', 'PHP', 'MySQL'],
    },
  ],
  education: [
    {
      title: 'Expert en Transformation Digitale (Bac+5), 5ème année (Master 2)',
      school: 'HETIC',
      period: '2026 – 2027',
      location: 'France',
      current: true,
    },
    {
      title: 'Expert en Transformation Digitale (Bac+5), 4ème année (Master 1)',
      school: 'HETIC',
      period: '2025 – 2026',
      location: 'France',
    },
    {
      title: 'Master en Ingénierie du Logiciel et Traitement de l\'Information',
      school: 'Université de Boumerdès',
      period: '2017 – 2019',
      location: 'Algérie',
    },
    {
      title: 'Licence en Systèmes d\'Information',
      school: 'Université de Boumerdès',
      period: '2015 – 2017',
      location: 'Algérie',
    },
  ],
  interests: [
    { label: 'Teaching & Math', description: 'I love sharing my knowledge and helping others understand complex concepts.' },
    { label: 'Animation, presentation & public speaking', description: 'I enjoy facilitating sessions, designing presentations, and public speaking to share ideas clearly.' },
  ],
  languages: ['Arabe', 'Anglais', 'Français'],
}
