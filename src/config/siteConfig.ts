/**
 * Configuration du Site - Template
 * 
 * Ce fichier contient toutes les variables personnalisables du template.
 * Modifiez les valeurs ci-dessous pour adapter le site à votre projet.
 */

export const siteConfig = {
  // === IDENTITÉ DU PROJET ===
  projectName: "Gîte & Chambres d'Hôtes Ollioules", // Nom officiel du projet
  projectShortName: "Domaine d'Ollioule", // Nom commercial court
  projectType: "hébergement touristique premium", // Type d'activité
  tagline: "Éthique & esthétique sous un même toit", // Slogan marketing
  
  // === CONCEPT ET VISION ===
  projectConcept: "Transformation d'une bâtisse de charme de 1800 en hébergement touristique premium de 10 suites sur un domaine de 1,5 hectare", 
  projectVision: "Créer un lieu d'exception alliant patrimoine historique provençal et confort contemporain",
  projectDescription: "Acquisition et transformation d'une propriété historique d'Ollioule en hébergement haut de gamme proposant 10 suites indépendantes dans un cadre authentique de 14 817m²",
  
  // === LOCALISATION ===
  location: {
    city: "Ollioule",
    department: "Var", 
    departmentNumber: "83",
    region: "PACA",
    coordinates: {
      lat: 43.130218522331916, // GPS exact 591 chemin du kiosque Ollioules
      lng: 5.864407083516647   // GPS exact 591 chemin du kiosque Ollioules
    }
  },
  
  // === ADRESSE ET CONTACT ===
  address: {
    street: "591 chemin du kiosque",
    postalCode: "83190",
    city: "Ollioules",
    fullAddress: "591 chemin du kiosque, 83190 Ollioules"
  },
  
  contact: {
    email: "contact@ollioule-domaine.fr", // Adapté du projet Domaine du Clochet
    phone: "+33 4 XX XX XX XX", // À définir - masqué dans le projet original
    // Ajoutez d'autres informations de contact si nécessaire
  },
  
  // === ACTIVITÉS ET SERVICES ===
  mainActivity: "hébergement touristique haut de gamme",
  services: {
    accommodation1: "10 suites indépendantes de 25 à 50m²", 
    accommodation2: "espaces communs avec salon détente et terrasses aménagées",
    activities: "activités nature, randonnées GR, bien-être et spa", 
    events: "mariages, séminaires d'entreprise, retraites bien-être",
    specialServices: "table d'hôtes, piscine lagon, vue mer potentielle, cadre historique 1800"
  },
  
  // === VALEURS ET POSITIONNEMENT ===
  values: {
    proposition1: "patrimoine historique préservé", // Bâtisse de 1800
    proposition2: "hébergement haut de gamme", // 10 suites premium 
    proposition3: "cadre exceptionnel", // 1,5 hectare vue mer
    ecological: "développement durable et respect de l'environnement provençal",
    ethics: "valorisation du patrimoine local et de l'artisanat régional"
  },
  
  // === DONNÉES DE MARCHÉ ===
  market: {
    pricing: {
      premiumLodging: "150€/nuit moyenne pondérée", 
      highSeason: "183€/nuit (juillet)",
      lowSeason: "96€/nuit (janvier)",
      weekend: "255€ pour 2 nuits",
      withPool: "221€/nuit (différenciation piscine)"
    },
    statistics: {
      localStats: "Var 1er département touristique France : 83M nuitées 2024, +2% vs 2023",
      sectorStats: "Ollioule : 196 locations courte durée, taux occupation 84% janvier",
      competitionStats: "33% concurrents avec piscine, note moyenne 4.4/5, terrain moyen vs 1.5ha unique"
    }
  },
  
  // === MÉDIAS ET ASSETS ===
  media: {
    heroImage: "/photos/projet-futur-principal.png", // Image principale - rendu 3D du projet futur
    logo: "/photos/LOGO.png",
    gallery: {
      // Définissez les images de votre galerie
      main: "/photos/GALLERY_MAIN.jpg",
      beforeAfter: {
        before: "/photos/AVANT.jpg",
        after: "/photos/APRES.jpg"
      }
    },
    documents: {
      // Documents PDF à télécharger
      businessPlan: "/photos/BUSINESS_PLAN.pdf",
      brochure: "/photos/BROCHURE.pdf",
      // Ajoutez d'autres documents selon les besoins
    }
  },
  
  // === MÉTADONNÉES DU SITE ===
  seo: {
    title: "TITRE_DU_SITE",
    description: "DESCRIPTION_META",
    keywords: "MOTS_CLES_SEO"
  },
  
  // === CONFIGURATION TECHNIQUE ===
  technical: {
    packageName: "nom-du-package", // Pour package.json
    apiKeys: {
      // Clés d'API si nécessaires (ex: Mapbox)
      mapbox: "MAPBOX_API_KEY"
    }
  },
  
  // === DESIGN ET COULEURS ===
  design: {
    theme: "THEME_DESIGN", // Ex: "patrimoine rural"
    primaryColor: "COULEUR_PRIMAIRE",
    secondaryColor: "COULEUR_SECONDAIRE"
  }
};

// Types TypeScript pour validation
export type SiteConfig = typeof siteConfig;

// Fonction helper pour récupérer la configuration
export const getConfig = () => siteConfig;

// Fonction pour vérifier si une valeur est un placeholder
export const isPlaceholder = (value: string): boolean => {
  return value.includes('_') && value === value.toUpperCase();
};

// Export par défaut
export default siteConfig;