/**
 * Configuration de Test - Données Fictives
 * 
 * Ce fichier contient des données de test pour vérifier le bon fonctionnement du template
 * Remplacez siteConfig.ts par ce fichier pour tester le template
 */

export const siteConfigTest = {
  // === IDENTITÉ DU PROJET ===
  projectName: "Villa Méditerranéenne Ollioule",
  projectShortName: "Villa Ollioule", 
  projectType: "résidence de luxe",
  tagline: "Un art de vivre exceptionnel au cœur de la Provence",
  
  // === CONCEPT ET VISION ===
  projectConcept: "Alliance entre luxe moderne, authenticité provençale et bien-être au cœur d'Ollioule",
  projectVision: "Créer un lieu d'exception où se mélangent tradition provençale et confort contemporain",
  projectDescription: "Villa Méditerranéenne Ollioule propose un concept unique alliant hébergement haut de gamme, services de conciergerie et expériences authentiques dans le cadre enchanteur d'Ollioule, entre mer et collines.",
  
  // === LOCALISATION ===
  location: {
    city: "Ollioule",
    department: "Var", 
    departmentNumber: "83",
    region: "PACA",
    coordinates: {
      lat: 43.1389,
      lng: 5.8497
    }
  },
  
  // === ADRESSE ET CONTACT ===
  address: {
    street: "123 Avenue de Provence",
    postalCode: "83190",
    city: "Ollioule",
    fullAddress: "Villa Ollioule, 123 Avenue de Provence, 83190 Ollioule"
  },
  
  contact: {
    email: "contact@villa-ollioule.fr",
    phone: "+33 4 94 XX XX XX"
  },
  
  // === ACTIVITÉS ET SERVICES ===
  mainActivity: "hébergement de luxe",
  services: {
    accommodation1: "suites avec vue mer",
    accommodation2: "villas privatives avec piscine", 
    activities: "excursions provençales et œnotourisme",
    events: "réceptions privées et événements d'entreprise",
    specialServices: "services de conciergerie, spa wellness, cuisine gastronomique"
  },
  
  // === VALEURS ET POSITIONNEMENT ===
  values: {
    proposition1: "luxe authentique",
    proposition2: "expérience sur-mesure",
    proposition3: "excellence du service",
    ecological: "démarche éco-responsable et développement durable",
    ethics: "valorisation du patrimoine local et des producteurs régionaux"
  },
  
  // === DONNÉES DE MARCHÉ ===
  market: {
    pricing: {
      premiumLodging: "350€/nuit"
    },
    statistics: {
      localStats: "2.8 millions de visiteurs dans le Var en 2023",
      sectorStats: "Croissance du tourisme de luxe +15% en PACA",
      competitionStats: "30% de taux d'occupation moyen hôtellerie haut de gamme Var"
    }
  },
  
  // === MÉDIAS ET ASSETS ===
  media: {
    heroImage: "/photos/hero-placeholder.jpg",
    logo: "/photos/logo-villa.png",
    gallery: {
      main: "/photos/gallery-principale.jpg",
      beforeAfter: {
        before: "/photos/avant-renovation.jpg",
        after: "/photos/apres-renovation.jpg"
      }
    },
    documents: {
      businessPlan: "/photos/business-plan-villa.pdf",
      brochure: "/photos/brochure-villa.pdf"
    }
  },
  
  // === MÉTADONNÉES DU SITE ===
  seo: {
    title: "Villa Méditerranéenne Ollioule - Hébergement de Luxe en Provence",
    description: "Découvrez Villa Ollioule, hébergement de luxe au cœur de la Provence. Suites avec vue mer, services haut de gamme et expériences authentiques à Ollioule.",
    keywords: "villa, luxe, Ollioule, Var, PACA, hébergement, Provence, mer"
  },
  
  // === CONFIGURATION TECHNIQUE ===
  technical: {
    packageName: "villa-ollioule-site",
    apiKeys: {
      mapbox: "TEST_MAPBOX_API_KEY"
    }
  },
  
  // === DESIGN ET COULEURS ===
  design: {
    theme: "luxe méditerranéen",
    primaryColor: "beige",
    secondaryColor: "olive"
  }
};

export default siteConfigTest;