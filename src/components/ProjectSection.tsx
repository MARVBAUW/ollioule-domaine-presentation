
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
// Accordion imports removed - replaced by static content
// Tabs imports removed - replaced by static sections
import { MapPin, Home, Leaf, Building, Bed, Users, Clock, ArrowRight, FileText } from "lucide-react";
import DomainMap from './DomainMap';
import PdfViewer from './PdfViewer';

const ProjectSection = () => {
  return (
    <section id="project" className="bg-white py-16 md:py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-olive-800 mb-4">LE PROJET</h2>
          <p className="text-olive-600 max-w-2xl mx-auto">
            Un hébergement d'exception au cœur du Var
          </p>
        </div>
        
        <div className="space-y-16">
          {/* 1. Concept, Vision et Localisation */}
          <div className="animate-fade-in [animation-delay:200ms] opacity-0">
            <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
              <Leaf className="mr-2 text-olive-600" size={24} />
              Concept et Vision
            </h3>
            <div className="bg-cream-50 p-8 rounded-lg border border-cream-200 mb-8">
              <p className="text-xl italic text-center text-olive-700">
                "Alliance unique entre patrimoine historique, confort contemporain et hébergement haut de gamme"
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border border-olive-100 mb-8">
              <p className="text-olive-700 mb-4">
                Le projet consiste à la transformation d'une bâtisse historique de 1800 en hébergement touristique premium de 10 suites indépendantes sur un domaine de 1,5 hectare. Ce lieu d'exception proposera des suites haut de gamme, des espaces de détente, une piscine lagon et des événements sur mesure, le tout dans un cadre naturel raffiné et engagé écologiquement.
              </p>
              <p className="text-olive-700 mb-4">
                Le domaine incarne une alliance entre patrimoine authentique, confort contemporain et préservation de l'environnement provençal, tout en valorisant l'histoire des bâtiments et la beauté du terroir local.
              </p>
              <p className="text-olive-700 mb-4">
                Il met à l'honneur l'art de vivre provençal et propose des prestations haut de gamme, alliant raffinement, authenticité et engagement responsable.
              </p>
              
              <h4 className="font-semibold text-lg mt-6 mb-3 text-olive-700">Une expérience d'hébergement unique</h4>
              <p className="text-olive-700 mb-4">
                L'objectif est de faire du domaine un lieu d'exception dédié au bien-être de nos hôtes, un havre de paix où sérénité et confort sont au cœur des priorités. Il accueille aussi bien des familles en quête d'authenticité que des couples recherchant le raffinement, des groupes d'affaires que des célébrations privées. Nous privilégions les produits locaux et biologiques pour nos services de restauration.
              </p>
              
              <h4 className="font-semibold text-lg mt-6 mb-3 text-olive-700">Un cadre idyllique et raffiné</h4>
              <p className="text-olive-700">
                Pensé comme un hôtel particulier luxueux et intimiste, le domaine offre une approche écoresponsable, privilégiant la biodiversité, les circuits courts et les matériaux naturels. Ici, l'élégance se mêle à la nature pour offrir une expérience unique, où chaque détail est conçu pour favoriser la détente et l'harmonie avec l'environnement provençal.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-lg border border-olive-100">
                <h4 className="font-semibold text-lg mb-4 flex items-center">
                  <MapPin className="mr-2 text-olive-600" size={20} />
                  Localisation Stratégique
                </h4>
                <ul className="space-y-2 text-olive-700 mb-4">
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span><strong>Commune:</strong> Ollioule, Var (83)</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span><strong>À 10 minutes</strong> du centre de Toulon</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span><strong>À 5-6 minutes</strong> des plages (Sanary, Bandol)</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>Position privilégiée entre Méditerranée et arrière-pays varois</span>
                  </li>
                </ul>
                
                <DomainMap />
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-olive-100">
                <h4 className="font-semibold text-lg mb-4 flex items-center">
                  <Home className="mr-2 text-olive-600" size={20} />
                  Accessibilité
                </h4>
                <ul className="space-y-2 text-olive-700">
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>Aéroport Marseille-Provence: 80 km (1h15)</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>Gare TGV Toulon: 15 km (20 min)</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>Autoroute A50: Accès direct</span>
                  </li>
                  <li className="font-semibold mt-2">Sites touristiques à proximité:</li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>5 min des plages de Sanary-sur-Mer</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>10 min de Bandol et ses vignobles</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>15 min du centre historique de Toulon</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="mr-2 text-olive-500 mt-1" size={16} />
                    <span>45 min de Cassis et les Calanques</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <h4 className="font-semibold text-lg mb-4">Les atouts du domaine</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="h-12 w-12 bg-olive-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Bed className="text-olive-700" size={20} />
                  </div>
                  <h5 className="font-medium mb-2">10 suites premium</h5>
                  <p className="text-sm text-olive-600">Hébergement haut de gamme de 25 à 50m²</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="h-12 w-12 bg-olive-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Building className="text-olive-700" size={20} />
                  </div>
                  <h5 className="font-medium mb-2">Piscine lagon</h5>
                  <p className="text-sm text-olive-600">Différenciation concurrentielle majeure</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="h-12 w-12 bg-olive-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Home className="text-olive-700" size={20} />
                  </div>
                  <h5 className="font-medium mb-2">Espaces communs</h5>
                  <p className="text-sm text-olive-600">Salon détente et terrasses aménagées</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="h-12 w-12 bg-olive-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Users className="text-olive-700" size={20} />
                  </div>
                  <h5 className="font-medium mb-2">Espace événementiel</h5>
                  <p className="text-sm text-olive-600">Pour mariages, séminaires et célébrations</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* 2. Infrastructures du Domaine */}
          <div className="animate-fade-in [animation-delay:300ms] opacity-0">
            <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
              <Building className="mr-2 text-olive-600" size={24} />
              Infrastructures du Domaine
            </h3>
            
            <div className="space-y-12 mb-8">
              {/* Section Avant / Après */}
              <div className="bg-gradient-to-br from-beige-50 to-cream-50 p-8 rounded-xl border border-beige-200 shadow-sm">
                <h4 className="text-2xl font-semibold text-olive-800 mb-6 flex items-center">
                  <ArrowRight className="mr-3 text-olive-600" size={24} />
                  Plans et Projections du Domaine
                </h4>
                
                {/* Plans cadastraux et élévations */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  <div className="bg-white p-3 rounded-lg border border-beige-200">
                    <img 
                      src="/photos/plan-cadastral.png" 
                      alt="Plan cadastral du domaine" 
                      className="w-full h-32 object-contain rounded mb-2"
                    />
                    <h5 className="font-medium text-olive-800 text-center text-sm">Plan Cadastral</h5>
                  </div>
                  
                  <div className="bg-white p-3 rounded-lg border border-beige-200">
                    <img 
                      src="/photos/elevation-facade-sud.png" 
                      alt="Élévation façade sud" 
                      className="w-full h-32 object-contain rounded mb-2"
                    />
                    <h5 className="font-medium text-olive-800 text-center text-sm">Façade Sud</h5>
                  </div>
                  
                  <div className="bg-white p-3 rounded-lg border border-beige-200">
                    <img 
                      src="/photos/projet-futur-vue2.png" 
                      alt="Rendu 3D du projet futur" 
                      className="w-full h-32 object-contain rounded mb-2"
                    />
                    <h5 className="font-medium text-olive-800 text-center text-sm">Vision Future</h5>
                  </div>
                </div>
                
                <h4 className="text-xl font-semibold text-olive-800 mb-4 mt-6">Transformation : Avant / Après</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card>
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <img 
                          src="/photos/AVANT.png" 
                          alt="État actuel du domaine" 
                          className="w-full h-auto rounded-md"
                        />
                      </div>
                      <h4 className="font-semibold text-lg mb-2">État Actuel</h4>
                      <ul className="list-disc list-inside space-y-1 text-olive-700">
                        <li>Une bastide traditionnelle à réhabiliter</li>
                        <li>Une grange à transformer</li>
                        <li>Un garage à reconvertir</li>
                        <li>Des espaces extérieurs à valoriser</li>
                      </ul>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <img 
                          src="/photos/apres.png" 
                          alt="Rendu projeté du domaine" 
                          className="w-full h-auto rounded-md"
                        />
                      </div>
                      <h4 className="font-semibold text-lg mb-2">Vision Future</h4>
                      <ul className="list-disc list-inside space-y-1 text-olive-700">
                        <li>Réhabilitation de la grange en espace de réception (120 m²)</li>
                        <li>Conversion du garage en trois chambres d'hôtes</li>
                        <li>Aménagement paysager complet</li>
                        <li>Installation des équipements premium</li>
                        <li>Six gîtes haut de gamme</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              {/* Section Équipements Premium */}
              <div className="bg-gradient-to-br from-cream-50 to-beige-50 p-8 rounded-xl border border-cream-200 shadow-sm">
                <h4 className="text-2xl font-semibold text-olive-800 mb-6 flex items-center">
                  <Building className="mr-3 text-olive-600" size={24} />
                  Équipements Premium
                </h4>
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4">Équipements et services premium</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <ul className="list-disc list-inside space-y-2 text-olive-700">
                        <li>Piscine lagon avec zone détente</li>
                        <li>Espaces spa et bien-être (1500 m²)</li>
                        <li>2 terrasses panoramiques aménagées</li>
                        <li>Solarium avec vue mer</li>
                        <li>4-5 espaces de détente extérieurs avec mobilier haut de gamme</li>
                      </ul>
                      <ul className="list-disc list-inside space-y-2 text-olive-700">
                        <li>Salon commun de 50 m²</li>
                        <li>Espaces détente, cuisine d'été</li>
                        <li>Local technique et buanderie</li>
                        <li>Capacité d'accueil: 20 personnes maximum</li>
                        <li>10 suites indépendantes de 25-50 m²</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Section Hébergements Luxueux */}
              <div className="bg-gradient-to-br from-olive-50 to-cream-50 p-8 rounded-xl border border-olive-200 shadow-sm">
                <h4 className="text-2xl font-semibold text-olive-800 mb-6 flex items-center">
                  <Bed className="mr-3 text-olive-600" size={24} />
                  Hébergements Luxueux
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card>
                    <CardContent className="p-6">
                      <h4 className="flex items-center font-semibold text-lg mb-3">
                        <Building className="mr-2 text-olive-600" size={20} />
                        6 gîtes haut de gamme
                      </h4>
                      <ul className="list-disc list-inside space-y-2 text-olive-700">
                        <li>Vue imprenable sur la piscine et les jardins</li>
                        <li>Accès direct à la piscine et au SPA</li>
                        <li>Atmosphère chic et authentique (style Campagne Chic)</li>
                        <li>Cuisine équipée, literie haut de gamme</li>
                        <li>2 gîtes avec terrasse privative</li>
                      </ul>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <h4 className="flex items-center font-semibold text-lg mb-3">
                        <Bed className="mr-2 text-olive-600" size={20} />
                        3 suites au cœur du domaine
                      </h4>
                      <ul className="list-disc list-inside space-y-2 text-olive-700">
                        <li>Vue directe sur les paddocks</li>
                        <li>Spa privatif</li>
                        <li>Décoration soignée avec matériaux nobles</li>
                        <li>Salle de bain privative, bureau</li>
                        <li>Machine à café/thé, TV, literie premium</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
          
          {/* New section: Concept & Design */}
          <div className="animate-fade-in [animation-delay:350ms] opacity-0">
            <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
              <FileText className="mr-2 text-olive-600" size={24} />
              Concept & Design
            </h3>
            
            <div className="bg-white p-6 rounded-lg border border-olive-100">
              <PdfViewer pdfUrl="/photos/ESTHETIQUE.pdf" />
            </div>
          </div>
          
          {/* 3. Porteur du projet */}
          <div className="animate-fade-in [animation-delay:400ms] opacity-0">
            <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
              <Users className="mr-2 text-olive-600" size={24} />
              Porteur du projet
            </h3>
            
            <div className="flex flex-col md:flex-row items-center gap-8 bg-cream-50 p-8 rounded-lg">
              <div className="w-full md:w-1/3">
                <img 
                  src="/photos/CV2.png" 
                  alt="Tiphanie MORAY" 
                  className="h-64 w-64 mx-auto rounded-full object-cover"
                />
              </div>
              <div className="w-full md:w-2/3">
                <h4 className="text-xl font-semibold mb-3">Tiphanie MORAY</h4>
                
                <div className="mt-4 space-y-6">
                  <div>
                    <h5 className="font-semibold text-olive-800 mb-2">Formation académique</h5>
                    <ul className="list-disc list-inside space-y-2 text-olive-700">
                      <li>Master Manager des Actifs Immobiliers (BAC+5) - Gestion de patrimoine immobilier</li>
                      <li>Diplôme de Conseillère en design d'intérieur (BAC+2) - Architecture d'intérieur & Design d'espace</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-olive-800 mb-2">Compétences en gestion immobilière</h5>
                    <ul className="list-disc list-inside space-y-1 text-olive-700">
                      <li>Élaboration de budgets prévisionnels réalistes</li>
                      <li>Optimisation des charges et maîtrise des coûts</li>
                      <li>Gestion technique des bâtiments</li>
                      <li>Expertise en exploitation locative et expérience client</li>
                      <li>Maîtrise du cadre juridique et administratif</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-olive-800 mb-2">Compétences en architecture d'intérieur</h5>
                    <ul className="list-disc list-inside space-y-1 text-olive-700">
                      <li>Conception de lieux uniques et immersifs</li>
                      <li>Optimisation de l'espace et ergonomie</li>
                      <li>Sélection de matériaux nobles, locaux et durables</li>
                      <li>Création d'expériences sensorielles et émotionnelles</li>
                      <li>Décoration et aménagement d'hébergements touristiques</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-olive-800 mb-2">Qualités personnelles</h5>
                    <ul className="list-disc list-inside space-y-1 text-olive-700">
                      <li>Organisation rigoureuse et gestion multi-tâches</li>
                      <li>Exigence de qualité dans chaque détail</li>
                      <li>Sens développé du service client</li>
                      <li>Maniatisme constructif garantissant des lieux impeccables</li>
                      <li>Forte sensibilité à l'authenticité et au respect du vivant</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 4. Organisation et gestion */}
          <div className="animate-fade-in [animation-delay:500ms] opacity-0">
            <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
              <Clock className="mr-2 text-olive-600" size={24} />
              Organisation et gestion du domaine
            </h3>
            
            <div className="w-full space-y-8">
              <div>
                <h4 className="text-lg font-medium mb-4 text-olive-800">Structure opérationnelle</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                  <Card>
                    <CardContent className="p-4">
                      <h5 className="font-medium mb-3 text-olive-700">Gestion de l'accueil</h5>
                      <ul className="list-disc list-inside space-y-1 text-olive-700 text-sm">
                        <li>Personnel qualifié à temps partiel</li>
                        <li>Accueil et surveillance quotidienne</li>
                        <li>Suivi qualité, encadrement des activités</li>
                        <li>Entretien des espaces, maintenance</li>
                        <li>Expertise en hôtellerie de charme</li>
                      </ul>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h5 className="font-medium mb-3 text-olive-700">Gestion des hébergements</h5>
                      <ul className="list-disc list-inside space-y-1 text-olive-700 text-sm">
                        <li>Assurée directement par la fondatrice</li>
                        <li>Préparation des petits-déjeuners</li>
                        <li>Entretien minutieux, accueil personnalisé</li>
                        <li>Gestion des réservations</li>
                        <li>Disponibilité permanente</li>
                      </ul>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h5 className="font-medium mb-3 text-olive-700">Gestion financière</h5>
                      <ul className="list-disc list-inside space-y-1 text-olive-700 text-sm">
                        <li>Confiée à un expert-comptable externe</li>
                        <li>Suivi rigoureux des flux financiers</li>
                        <li>Fiscalité et obligations réglementaires</li>
                        <li>Reporting régulier</li>
                        <li>Conseil en optimisation financière</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-medium mb-4 text-olive-800">Services proposés</h4>
                <ul className="list-disc list-inside space-y-1 text-olive-700">
                  <li><strong>Service premium:</strong> Blanchisserie interne, réactivité et qualité optimale</li>
                  <li><strong>Restauration:</strong> Petits déjeuners maison avec produits bio et locaux</li>
                  <li><strong>Activités nature:</strong> Randonnées, séjours bien-être, conférences et ateliers patrimoniaux</li>
                  <li><strong>Tourisme local:</strong> Conseils personnalisés, mise en avant des producteurs locaux</li>
                  <li><strong>Bien-être:</strong> Séances avec des professionnels (masseurs, thérapeutes, yoga)</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-medium mb-4 text-olive-800">Expérience client et satisfaction</h4>
                <ul className="list-disc list-inside space-y-1 text-olive-700">
                  <li><strong>Accueil personnalisé:</strong> Panier de bienvenue avec produits locaux, lettre manuscrite</li>
                  <li><strong>Digitalisation:</strong> QR code dans chaque hébergement donnant accès aux informations essentielles</li>
                  <li><strong>Service de conciergerie:</strong> Recommandations sur mesure pour balades, artisans, expériences locales</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-medium mb-4 text-olive-800">Engagement écologique</h4>
                <ul className="list-disc list-inside space-y-1 text-olive-700">
                  <li><strong>Énergies renouvelables:</strong> Panneaux solaires, récupération des eaux de pluie, puits naturel</li>
                  <li><strong>Circuit court:</strong> Approvisionnement local et bio pour les petits-déjeuners</li>
                  <li><strong>Matériaux durables:</strong> Pour la construction et la décoration</li>
                  <li><strong>Gestion responsable:</strong> Tri des déchets, ampoules économiques, bouteilles rechargeables</li>
                  <li><strong>Mobilité douce:</strong> Vélos à disposition des hôtes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
