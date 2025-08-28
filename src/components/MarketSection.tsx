
import React, { useState } from 'react';
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BarChart3, PieChart, Users, Building, AreaChart, Briefcase, 
  MapPin, TrendingUp, BadgeDollarSign, LineChart
} from "lucide-react";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  AccordionStatic as Accordion, 
  AccordionContentStatic as AccordionContent, 
  AccordionItemStatic as AccordionItem, 
  AccordionTriggerStatic as AccordionTrigger
} from "@/components/ui/accordion-static";
import {
  ChartContainer, ChartLegend, ChartLegendContent
} from "@/components/ui/chart";

const MarketSection = () => {

  return (
    <section id="market" className="bg-cream-50 py-16 md:py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-olive-800 mb-4">ÉTUDE DE MARCHÉ</h2>
          <p className="text-olive-600 max-w-2xl mx-auto">
            Analyse approfondie du marché de l'hébergement touristique haut de gamme, clientèle cible et positionnement stratégique du projet Ollioule
          </p>
        </div>
        
        {/* Tabs for sections */}
        <div className="w-full space-y-16">

          {/* Section 1: Marché Touristique du Var */}
          <div className="bg-gradient-to-br from-beige-50 via-white to-beige-100 p-10 rounded-2xl border border-beige-200 shadow-lg">
            <div className="bg-beige-600 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <BarChart3 className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Marché Touristique Régional</h3>
              </div>
            </div>
            <div className="mb-10">
              <h4 className="text-xl font-semibold text-gray-700 mb-6">Aperçu du tourisme en PACA et dans le Var</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Touristes en PACA</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">32M</p>
                    <p className="text-sm text-olive-600">visiteurs en 2023</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Nuitées touristiques</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">237,7M</p>
                    <p className="text-sm text-olive-600">+57% vs 2021</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Touristes français</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">80%</p>
                    <p className="text-sm text-olive-600">des visiteurs</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Dépense moyenne</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">70,8€</p>
                    <p className="text-sm text-olive-600">par jour/personne</p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-medium text-olive-700 mb-4">Focus sur le Var</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Visiteurs dans le Var</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">9,4M</p>
                    <p className="text-sm text-olive-600">en 2023</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Nuitées annuelles</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">66M</p>
                    <p className="text-sm text-olive-600">dans le département</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Capacité d'accueil</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">626k</p>
                    <p className="text-sm text-olive-600">lits touristiques</p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-medium text-olive-700 mb-4">Répartition saisonnière des nuitées</h4>
              <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
                <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-olive-700 font-medium">Haute saison (juin-sept)</span>
                      <span className="text-olive-800 font-bold">65%</span>
                    </div>
                    <Progress value={65} className="h-2 bg-cream-200" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-olive-700 font-medium">Moyenne saison (avr-mai, oct)</span>
                      <span className="text-olive-800 font-bold">22%</span>
                    </div>
                    <Progress value={22} className="h-2 bg-cream-200" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-olive-700 font-medium">Basse saison (nov-mars)</span>
                      <span className="text-olive-800 font-bold">13%</span>
                    </div>
                    <Progress value={13} className="h-2 bg-cream-200" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm space-y-6 p-6">
                <div>
                  <h4 className="text-lg font-semibold text-olive-700 mb-4">Le tourisme rural haut de gamme</h4>
                  <div className="space-y-4 text-olive-700">
                    <p><span className="font-semibold">Croissance annuelle du marché:</span> +8,4% (2019-2024)</p>
                    <p><span className="font-semibold">Prix moyen gîte haut de gamme (Var):</span> 175€/nuit</p>
                    <p><span className="font-semibold">Taux d'occupation:</span> 48% en moyenne annuelle, pics à 92% en été</p>
                    <p><span className="font-semibold">Chambres d'hôtes:</span> 10% des hébergements touristiques marchands en France</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-olive-700 mb-4">Tendances structurantes du marché</h4>
                  <ul className="list-disc pl-5 space-y-2 text-olive-700">
                    <li>Authenticité et personnalisation des séjours</li>
                    <li>Demande croissante pour le bien-être et la durabilité</li>
                    <li>Allongement de la saison touristique (+15% de réservations en moyenne saison depuis 2019)</li>
                    <li>Attentes de services numériques et connectivité de qualité</li>
                    <li>Forte tendance vers les hébergements écoresponsables</li>
                    <li>Recherche d'expériences sur mesure et immersives</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Marché Hébergement Premium */}
          <div className="bg-gradient-to-br from-cream-50 via-white to-cream-100 p-10 rounded-2xl border border-cream-200 shadow-lg">
            <div className="bg-cream-600 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <LineChart className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Marché Hébergement Premium</h3>
              </div>
            </div>
            <div className="mb-10">
              <h4 className="text-xl font-semibold text-gray-700 mb-6">Le marché de l'hébergement haut de gamme dans le Var</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Hébergements touristiques</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">626k</p>
                    <p className="text-sm text-olive-600">lits dans le Var</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Gîtes et chambres d'hôtes</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">41k</p>
                    <p className="text-sm text-olive-600">lits classés</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Hébergements premium</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">770+</p>
                    <p className="text-sm text-olive-600">4-5 étoiles et labels</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Secteur Ollioule</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">196</p>
                    <p className="text-sm text-olive-600">locations courte durée</p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-medium text-olive-700 mb-4">Chiffres clés du marché Ollioule et environs</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Prix moyen Ollioule</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">150€</p>
                    <p className="text-sm text-olive-600">par nuit en 2024</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Avec piscine</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">221€</p>
                    <p className="text-sm text-olive-600">tarif premium moyen</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Taux occupation</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">84%</p>
                    <p className="text-sm text-olive-600">en janvier 2024</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <p className="text-olive-500 mb-2">Concurrents piscine</p>
                    <p className="text-4xl font-bold text-olive-800 mb-2">33%</p>
                    <p className="text-sm text-olive-600">seulement</p>
                  </CardContent>
                </Card>
              </div>

              <Accordion className="bg-white rounded-lg shadow-sm mb-10">
                <AccordionItem value="market-evolution">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Évolution du marché de l'hébergement et tendances</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Développement de l'hébergement authentique et du bien-être</li>
                      <li>Priorité croissante aux séjours écoresponsables</li>
                      <li>Émergence des domaines patrimoniaux rénovés</li>
                      <li>Essor des expériences immersives et personnalisées</li>
                      <li>Baisse d'intérêt pour l'hôtellerie standardisée</li>
                      <li>Sensibilisation accrue à la qualité des services locaux</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="rural-events">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Le marché des événements ruraux</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <div className="space-y-6">
                      <div>
                        <h5 className="font-semibold mb-2 text-olive-700">Mariages</h5>
                        <ul className="list-disc pl-5 space-y-2 text-olive-700">
                          <li>3 200 mariages célébrés dans le Var en 2023</li>
                          <li>42% des couples recherchent un lieu atypique/rural</li>
                          <li>Budget moyen d'une réception dans un domaine rural: 18 500€</li>
                          <li>Prix moyen de location d'un domaine: 6 500€</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold mb-2 text-olive-700">Séminaires</h5>
                        <ul className="list-disc pl-5 space-y-2 text-olive-700">
                          <li>Croissance du marché: +9,2% (2019-2023)</li>
                          <li>Prix moyen d'un séminaire résidentiel: 228€/personne/jour</li>
                          <li>Durée moyenne en milieu rural: 2,3 jours</li>
                        </ul>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="combined-market">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Le marché combiné (patrimoine + hébergement haut de gamme)</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Segment en forte croissance avec peu d'acteurs proposant une expérience complète</li>
                      <li>Croissance significative de l'intérêt pour le tourisme patrimonial</li>
                      <li>Préférence pour des séjours authentiques en pleine nature (effet post-pandémie)</li>
                      <li>Montée de l'intérêt pour des valeurs éthiques (développement durable)</li>
                      <li>Demande pour des expériences personnalisées et culturelles</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Section 3: Target Customers */}
          <div className="bg-gradient-to-br from-olive-50 via-cream-50 to-olive-100 p-10 rounded-2xl border border-olive-200 shadow-lg">
            <div className="bg-olive-600 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <Users className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Analyse de la clientèle cible</h3>
              </div>
            </div>
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
                <Users className="mr-2" /> 
                <span>Analyse de la clientèle cible</span>
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                {/* Segment 1 */}
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-olive-200 rounded-full flex items-center justify-center">
                        <Users className="h-8 w-8 text-olive-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-olive-800 mb-1">Couples urbains CSP+</h4>
                        <p className="text-olive-700 text-sm mb-4">
                          En quête d'authenticité, 30-60 ans, cadres ou professions libérales des métropoles françaises et européennes
                        </p>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Revenus (&gt;80k€/an)</span>
                              <span className="text-xs text-olive-600">90%</span>
                            </div>
                            <Progress value={90} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Durée de séjour</span>
                              <span className="text-xs text-olive-600">2-5 nuits</span>
                            </div>
                            <Progress value={40} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Part du CA estimée</span>
                              <span className="text-xs text-olive-600">45%</span>
                            </div>
                            <Progress value={45} className="h-1.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Segment 2 */}
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-cream-200 rounded-full flex items-center justify-center">
                        <MapPin className="h-8 w-8 text-olive-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-olive-800 mb-1">Amateurs de patrimoine</h4>
                        <p className="text-olive-700 text-sm mb-4">
                          25-65 ans, passionnés d'histoire et d'architecture, intérêt pour l'authenticité provençale
                        </p>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Revenus (&gt;65k€/an)</span>
                              <span className="text-xs text-olive-600">75%</span>
                            </div>
                            <Progress value={75} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Durée de séjour</span>
                              <span className="text-xs text-olive-600">5-10 jours</span>
                            </div>
                            <Progress value={80} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Part du CA estimée</span>
                              <span className="text-xs text-olive-600">18%</span>
                            </div>
                            <Progress value={18} className="h-1.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Segment 3 */}
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-olive-200 rounded-full flex items-center justify-center">
                        <Users className="h-8 w-8 text-olive-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-olive-800 mb-1">Familles avec enfants/ados</h4>
                        <p className="text-olive-700 text-sm mb-4">
                          Parents 35-50 ans avec enfants &gt;12 ans, découverte nature, activités patrimoine
                        </p>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Revenus (&gt;70k€/an)</span>
                              <span className="text-xs text-olive-600">80%</span>
                            </div>
                            <Progress value={80} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Durée de séjour</span>
                              <span className="text-xs text-olive-600">7 jours</span>
                            </div>
                            <Progress value={70} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Part du CA estimée</span>
                              <span className="text-xs text-olive-600">22%</span>
                            </div>
                            <Progress value={22} className="h-1.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Segment 4 */}
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-cream-200 rounded-full flex items-center justify-center">
                        <Briefcase className="h-8 w-8 text-olive-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-olive-800 mb-1">Télétravailleurs et digital nomads</h4>
                        <p className="text-olive-700 text-sm mb-4">
                          25-45 ans, entrepreneurs, consultants ou salariés en télétravail, cadre inspirant
                        </p>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Revenus (&gt;60k€/an)</span>
                              <span className="text-xs text-olive-600">70%</span>
                            </div>
                            <Progress value={70} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Durée de séjour</span>
                              <span className="text-xs text-olive-600">1-3 semaines</span>
                            </div>
                            <Progress value={90} className="h-1.5" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs text-olive-600">Part du CA estimée</span>
                              <span className="text-xs text-olive-600">10%</span>
                            </div>
                            <Progress value={10} className="h-1.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Segment 5 */}
                <Card className="bg-white hover:shadow-md transition-shadow col-span-1 lg:col-span-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-olive-200 rounded-full flex items-center justify-center">
                        <BadgeDollarSign className="h-8 w-8 text-olive-700" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg text-olive-800 mb-1">Marché événementiel</h4>
                        <p className="text-olive-700 text-sm mb-4">
                          Couples futurs mariés, entreprises pour séminaires, cadre exclusif et services sur mesure
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-xs text-olive-600">Budget moyen</span>
                                <span className="text-xs text-olive-600">12-25k€</span>
                              </div>
                              <Progress value={80} className="h-1.5" />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-xs text-olive-600">Réservation anticipée</span>
                                <span className="text-xs text-olive-600">6-18 mois</span>
                              </div>
                              <Progress value={85} className="h-1.5" />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-xs text-olive-600">Part du CA estimée</span>
                                <span className="text-xs text-olive-600">15%</span>
                              </div>
                              <Progress value={15} className="h-1.5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Accordion className="bg-white rounded-lg shadow-sm">
                <AccordionItem value="consumption-trends">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Tendances de consommation et attentes</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <div className="space-y-6">
                      <div>
                        <h5 className="font-medium mb-4 text-olive-700">Critères décisionnels (par importance)</h5>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-olive-600">Cadre naturel exceptionnel</span>
                              <span className="text-sm font-medium text-olive-700">92% "très important"</span>
                            </div>
                            <Progress value={92} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-olive-600">Design et confort des hébergements</span>
                              <span className="text-sm font-medium text-olive-700">87%</span>
                            </div>
                            <Progress value={87} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-olive-600">Services personnalisés et attentions</span>
                              <span className="text-sm font-medium text-olive-700">83%</span>
                            </div>
                            <Progress value={83} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-olive-600">Engagement éco-responsable</span>
                              <span className="text-sm font-medium text-olive-700">76%</span>
                            </div>
                            <Progress value={76} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-olive-600">Activités uniques proposées sur place</span>
                              <span className="text-sm font-medium text-olive-700">72%</span>
                            </div>
                            <Progress value={72} className="h-2" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium mb-4 text-olive-700">Canaux de réservation privilégiés</h5>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Site internet du domaine</span>
                                <span className="text-sm font-medium text-olive-700">38%</span>
                              </div>
                              <Progress value={38} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Plateformes spécialisées haut de gamme</span>
                                <span className="text-sm font-medium text-olive-700">32%</span>
                              </div>
                              <Progress value={32} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Recommandations et bouche-à-oreille</span>
                                <span className="text-sm font-medium text-olive-700">22%</span>
                              </div>
                              <Progress value={22} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Agences de voyage spécialisées</span>
                                <span className="text-sm font-medium text-olive-700">8%</span>
                              </div>
                              <Progress value={8} className="h-2" />
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="font-medium mb-4 text-olive-700">Facteurs de satisfaction client</h5>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Accueil et relation humaine</span>
                                <span className="text-sm font-medium text-olive-700">4,8/5</span>
                              </div>
                              <Progress value={96} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Qualité des installations</span>
                                <span className="text-sm font-medium text-olive-700">4,7/5</span>
                              </div>
                              <Progress value={94} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Calme et environnement</span>
                                <span className="text-sm font-medium text-olive-700">4,6/5</span>
                              </div>
                              <Progress value={92} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm text-olive-600">Rapport qualité-prix</span>
                                <span className="text-sm font-medium text-olive-700">4,2/5</span>
                              </div>
                              <Progress value={84} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Section 4: Competitors */}
          <div className="bg-gradient-to-br from-beige-100 via-cream-50 to-beige-50 p-10 rounded-2xl border border-beige-300 shadow-lg">
            <div className="bg-beige-700 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <Building className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Étude de la concurrence</h3>
              </div>
            </div>
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
                <Building className="mr-2" />
                <span>Étude de la concurrence</span>
              </h3>
              
              <h4 className="text-xl font-medium text-olive-700 mb-4">Concurrence directe - Hébergements haut de gamme Ollioule et environs</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h5 className="font-semibold mb-2 text-olive-800">Villa Stephanie Luxury B&B</h5>
                    <p className="text-sm text-olive-600 mb-2">Sanary-sur-Mer, 8 km</p>
                    <div className="space-y-1 text-olive-700 mb-3 text-sm">
                      <p><span className="font-medium">Capacité:</span> 4 suites (8 pers.) + piscine</p>
                      <p><span className="font-medium">Tarif moyen:</span> 280-350€/nuit</p>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium text-olive-700 mb-1">Forces</p>
                        <ul className="list-disc pl-5 space-y-1 text-olive-600 text-xs">
                          <li>Notoriété établie</li>
                          <li>Proximité mer</li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-olive-700 mb-1">Faiblesses</p>
                        <ul className="list-disc pl-5 space-y-1 text-olive-600 text-xs">
                          <li>Pas de domaine privé</li>
                          <li>Taille limitée</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h5 className="font-semibold mb-2 text-olive-800">Domaine de la Borie</h5>
                    <p className="text-sm text-olive-600 mb-2">La Cadiere-d'Azur, 15 km</p>
                    <div className="space-y-1 text-olive-700 mb-3 text-sm">
                      <p><span className="font-medium">Capacité:</span> 6 gîtes (18 pers.) + piscine</p>
                      <p><span className="font-medium">Tarif moyen:</span> 180-250€/nuit</p>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium text-olive-700 mb-1">Forces</p>
                        <ul className="list-disc pl-5 space-y-1 text-olive-600 text-xs">
                          <li>Ambiance familiale</li>
                          <li>Vignoble sur site</li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-olive-700 mb-1">Faiblesses</p>
                        <ul className="list-disc pl-5 space-y-1 text-olive-600 text-xs">
                          <li>Pas de vue mer</li>
                          <li>Services limités</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h5 className="font-semibold mb-2 text-olive-800">Château de Bandol</h5>
                    <p className="text-sm text-olive-600 mb-2">Bandol, 12 km</p>
                    <div className="space-y-1 text-olive-700 mb-3 text-sm">
                      <p><span className="font-medium">Capacité:</span> 8 suites (16 pers.) + spa</p>
                      <p><span className="font-medium">Tarif moyen:</span> 320-450€/nuit</p>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium text-olive-700 mb-1">Forces</p>
                        <ul className="list-disc pl-5 space-y-1 text-olive-600 text-xs">
                          <li>Prestige du lieu</li>
                          <li>Services complets</li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-olive-700 mb-1">Faiblesses</p>
                        <ul className="list-disc pl-5 space-y-1 text-olive-600 text-xs">
                          <li>Tarifs très élevés</li>
                          <li>Moins d'intimité</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
                <h5 className="font-medium mb-4 text-olive-700">Taux d'occupation moyen des concurrents</h5>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-olive-600">Haute saison (juil-août)</span>
                      <span className="text-sm font-semibold text-olive-800">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-olive-600">Moyenne saison</span>
                      <span className="text-sm font-semibold text-olive-800">62%</span>
                    </div>
                    <Progress value={62} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-olive-600">Basse saison</span>
                      <span className="text-sm font-semibold text-olive-800">28%</span>
                    </div>
                    <Progress value={28} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-olive-600">Moyenne annuelle</span>
                      <span className="text-sm font-semibold text-olive-800">54%</span>
                    </div>
                    <Progress value={54} className="h-2" />
                  </div>
                </div>
              </div>
              
              <Accordion className="bg-white rounded-lg shadow-sm">
                <AccordionItem value="indirect-comp">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Concurrence indirecte</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <div className="space-y-6">
                      <div>
                        <h5 className="font-medium mb-3 text-olive-700">Hébergements ruraux haut de gamme</h5>
                        <ul className="list-disc pl-5 space-y-2 text-olive-700">
                          <li>8 domaines viticoles avec hébergement (tarif: 230-350€/nuit, occupation: 58%)</li>
                          <li>12 mas provençaux rénovés (tarif: 180-280€/nuit, occupation: 51%)</li>
                          <li>5 bastides avec spa (tarif: 300-450€/nuit, occupation: 62%)</li>
                          <li><span className="font-medium">Concurrents à Ollioule:</span> Villa Olivia, Mas des Oliviers (8 km), Les Jardins de Provence (12 km)</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-3 text-olive-700">Centres d'activités sans hébergement</h5>
                        <ul className="list-disc pl-5 space-y-2 text-olive-700">
                          <li>12 centres d'activités nature (randonnée: 35€/h, stage: 300-450€/semaine)</li>
                          <li>8 écuries de propriétaires (pension: 350-500€/mois)</li>
                          <li>5 centres patrimoniaux (visite: 40€/h, atelier: 60-90€/séance)</li>
                          <li><span className="font-medium">Concurrents près d'Ollioule:</span> Activités Nature Var (10 km), Randonnées Provence (15 km)</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-3 text-olive-700">Lieux d'événements</h5>
                        <ul className="list-disc pl-5 space-y-2 text-olive-700">
                          <li>Une dizaine de domaines dans un rayon de 40 km</li>
                          <li>Tarifs: entre 3 500€ et 12 000€ pour la privatisation (sans hébergement ni restauration)</li>
                        </ul>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Section 5: SWOT Analysis */}
          <div className="bg-gradient-to-br from-cream-100 via-beige-50 to-cream-50 p-10 rounded-2xl border border-cream-300 shadow-lg">
            <div className="bg-cream-700 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <AreaChart className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Analyse SWOT du projet</h3>
              </div>
            </div>
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
                <AreaChart className="mr-2" />
                <span>Analyse SWOT du projet</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow border-l-4 border-l-green-500">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-green-700 mb-4">Forces</h4>
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Concept unique combinant patrimoine historique et hébergement haut de gamme</li>
                      <li>Localisation stratégique (10mn Toulon, 5mn mer)</li>
                      <li>Bâtisse authentique de 1800 différenciante</li>
                      <li>Infrastructures complètes sur un terrain de 14 817 m²</li>
                      <li>Approche éco-responsable en phase avec les tendances</li>
                      <li>Diversification des revenus (hébergement, spa, événementiel)</li>
                      <li>Services personnalisés avec expériences sur mesure</li>
                      <li>Vue mer potentielle et piscine lagon unique</li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow border-l-4 border-l-amber-500">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-amber-700 mb-4">Faiblesses</h4>
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Investissement initial conséquent (1,35M€)</li>
                      <li>Saisonnalité touristique marquée dans le Var</li>
                      <li>Dépendance aux conditions météorologiques pour certaines activités</li>
                      <li>Besoins en personnel qualifié (hôtellerie et accueil)</li>
                      <li>Coûts d'entretien élevés d'une bâtisse historique</li>
                      <li>Manque de notoriété initiale en tant que nouveau projet</li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-blue-700 mb-4">Opportunités</h4>
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Croissance du tourisme rural haut de gamme (+8,4%/an)</li>
                      <li>Demande croissante pour les expériences authentiques</li>
                      <li>Développement du tourisme patrimonial (+4,7%/an)</li>
                      <li>Essor du télétravail et des séjours hybrides</li>
                      <li>Extensions possibles (activités thérapeutiques, formation)</li>
                      <li>Allongement progressif de la saison touristique dans le Var</li>
                      <li>Marché des domaines patrimoniaux encore sous-exploité dans la région</li>
                      <li>Désir de connexion avec l'histoire et la nature post-pandémie</li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow border-l-4 border-l-red-500">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-red-700 mb-4">Menaces</h4>
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Concurrence potentielle de nouveaux entrants</li>
                      <li>Sensibilité aux crises économiques (segment luxe)</li>
                      <li>Évolution réglementaire (normes ERP, patrimoine historique)</li>
                      <li>Risques climatiques (sécheresse, canicule)</li>
                      <li>Difficultés de recrutement dans l'hôtellerie/restauration</li>
                      <li>Dépendance à la saisonnalité touristique</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Section 6: Financial Projections */}
          <div className="bg-gradient-to-br from-beige-50 via-cream-50 to-beige-100 p-10 rounded-2xl border border-beige-400 shadow-lg">
            <div className="bg-beige-800 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <BadgeDollarSign className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Projections commerciales et financières</h3>
              </div>
            </div>
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
                <BadgeDollarSign className="mr-2" />
                <span>Projections commerciales et financières</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg text-olive-800 mb-3">Segment hébergement touristique</h4>
                    <div className="space-y-3 text-olive-700 text-sm">
                      <p><span className="font-medium">Marché régional gîtes haut de gamme:</span> 185M€/an</p>
                      <p><span className="font-medium">Part de marché captable (année 3):</span> 0,16%</p>
                      <p><span className="font-medium">Potentiel annuel:</span> 296 000€</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg text-olive-800 mb-3">Segment activités nature</h4>
                    <div className="space-y-3 text-olive-700 text-sm">
                      <p><span className="font-medium">Marché régional tourisme nature:</span> 90M€/an</p>
                      <p><span className="font-medium">Part de marché captable (année 3):</span> 0,06%</p>
                      <p><span className="font-medium">Potentiel annuel:</span> 54 000€</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg text-olive-800 mb-3">Segment événementiel</h4>
                    <div className="space-y-3 text-olive-700 text-sm">
                      <p><span className="font-medium">Marché réceptions & séminaires ruraux:</span> 42M€/an</p>
                      <p><span className="font-medium">Part de marché captable (année 3):</span> 0,12%</p>
                      <p><span className="font-medium">Potentiel annuel:</span> 50 400€</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
                <h4 className="text-lg font-semibold text-olive-700 mb-4">Évolution prévisionnelle du taux d'occupation</h4>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Période</TableHead>
                        <TableHead>Année 1</TableHead>
                        <TableHead>Année 2</TableHead>
                        <TableHead>Année 3</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Haute saison (juil-août)</TableCell>
                        <TableCell>65%</TableCell>
                        <TableCell>75%</TableCell>
                        <TableCell>85%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Moyenne saison (avr-juin/sept-oct)</TableCell>
                        <TableCell>45%</TableCell>
                        <TableCell>58%</TableCell>
                        <TableCell>68%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Basse saison (novembre-mars)</TableCell>
                        <TableCell>25%</TableCell>
                        <TableCell>30%</TableCell>
                        <TableCell>38%</TableCell>
                      </TableRow>
                      <TableRow className="bg-cream-50">
                        <TableCell className="font-semibold">Moyenne annuelle</TableCell>
                        <TableCell className="font-semibold">42%</TableCell>
                        <TableCell className="font-semibold">51%</TableCell>
                        <TableCell className="font-semibold">59%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
                <h4 className="text-lg font-semibold text-olive-700 mb-4">Projections des revenus annuels détaillés</h4>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Source de revenus</TableHead>
                        <TableHead>Année 1</TableHead>
                        <TableHead>Année 2</TableHead>
                        <TableHead>Année 3</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Hébergements (gîtes et chambres)</TableCell>
                        <TableCell>195 000€</TableCell>
                        <TableCell>232 000€</TableCell>
                        <TableCell>267 000€</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Services spa et bien-être</TableCell>
                        <TableCell>38 400€</TableCell>
                        <TableCell>43 200€</TableCell>
                        <TableCell>48 000€</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Activités nature et patrimoine</TableCell>
                        <TableCell>11 760€</TableCell>
                        <TableCell>14 400€</TableCell>
                        <TableCell>16 800€</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Événements (mariages, séminaires)</TableCell>
                        <TableCell>34 000€</TableCell>
                        <TableCell>42 500€</TableCell>
                        <TableCell>52 000€</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Annexes de services</TableCell>
                        <TableCell>11 500€</TableCell>
                        <TableCell>14 800€</TableCell>
                        <TableCell>16 700€</TableCell>
                      </TableRow>
                      <TableRow className="bg-cream-50">
                        <TableCell className="font-semibold">TOTAL</TableCell>
                        <TableCell className="font-semibold">290 660€</TableCell>
                        <TableCell className="font-semibold">346 900€</TableCell>
                        <TableCell className="font-semibold">400 500€</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-olive-700 mb-4">Seuils de rentabilité</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="border border-olive-100">
                    <CardContent className="p-4">
                      <p className="font-semibold text-lg text-olive-800 mb-1">Année 1</p>
                      <div className="space-y-2 text-olive-700 text-sm">
                        <p>219,5 jours (atteint fin juillet)</p>
                        <p>Taux d'occupation minimum: 34%</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border border-olive-100">
                    <CardContent className="p-4">
                      <p className="font-semibold text-lg text-olive-800 mb-1">Année 2</p>
                      <div className="space-y-2 text-olive-700 text-sm">
                        <p>193 jours (atteint mi-juillet)</p>
                        <p>Taux d'occupation minimum: 32%</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border border-olive-100">
                    <CardContent className="p-4">
                      <p className="font-semibold text-lg text-olive-800 mb-1">Année 3</p>
                      <div className="space-y-2 text-olive-700 text-sm">
                        <p>175 jours (atteint fin juin)</p>
                        <p>Taux d'occupation minimum: 30%</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          {/* Section 7: Strategy */}
          <div className="bg-gradient-to-br from-olive-50 via-beige-50 to-olive-100 p-10 rounded-2xl border border-olive-300 shadow-lg">
            <div className="bg-olive-700 text-white p-4 rounded-xl mb-8 shadow-md">
              <div className="flex items-center">
                <Briefcase className="w-8 h-8 mr-4" />
                <h3 className="text-3xl font-bold">Recommandations stratégiques</h3>
              </div>
            </div>
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-olive-700 mb-6 flex items-center">
                <Briefcase className="mr-2" />
                <span>Recommandations stratégiques</span>
              </h3>
              
              <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
                <h4 className="text-lg font-semibold text-olive-700 mb-4">Positionnement marketing recommandé</h4>
                <p className="text-olive-700 italic mb-6">
                  "Haras-hôtel d'exception où l'éthique animale est au cœur du concept"
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="border-t-4 border-t-olive-600">
                    <CardContent className="p-4">
                      <h5 className="font-medium text-olive-800 mb-3">Excellence du cadre et des services</h5>
                      <p className="text-sm text-olive-700">
                        Hébergements premium dans un environnement naturel préservé, avec des prestations haut de gamme
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-t-4 border-t-olive-600">
                    <CardContent className="p-4">
                      <h5 className="font-medium text-olive-800 mb-3">Philosophie éthique et bien-être</h5>
                      <p className="text-sm text-olive-700">
                        Approche respectueuse du patrimoine, valeurs éco-responsables et engagement pour le développement durable
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-t-4 border-t-olive-600">
                    <CardContent className="p-4">
                      <h5 className="font-medium text-olive-800 mb-3">Expériences authentiques</h5>
                      <p className="text-sm text-olive-700">
                        Activités sur mesure, moments privilégiés et découvertes personnalisées pour chaque client
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              <Accordion className="bg-white rounded-lg shadow-sm mb-10">
                <AccordionItem value="pricing">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Stratégie tarifaire recommandée</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <div className="space-y-6">
                      <div>
                        <h5 className="font-medium mb-3 text-olive-700">Hébergements</h5>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Type</TableHead>
                              <TableHead>Haute saison</TableHead>
                              <TableHead>Moyenne saison</TableHead>
                              <TableHead>Basse saison</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow>
                              <TableCell className="font-medium">Gîtes</TableCell>
                              <TableCell>280-350€/nuit</TableCell>
                              <TableCell>220-280€/nuit</TableCell>
                              <TableCell>180-220€/nuit</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Chambres d'hôtes</TableCell>
                              <TableCell>180-220€/nuit</TableCell>
                              <TableCell>150-180€/nuit</TableCell>
                              <TableCell>120-150€/nuit</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-3 text-olive-700">Services bien-être et activités</h5>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Service</TableHead>
                              <TableHead>Tarif</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow>
                              <TableCell className="font-medium">Pension boxes</TableCell>
                              <TableCell>400-450€/mois</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Pension paddock</TableCell>
                              <TableCell>300-350€/mois</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Demi-pension</TableCell>
                              <TableCell>250-300€/mois</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Balades 1h</TableCell>
                              <TableCell>35-45€</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Balades 2h</TableCell>
                              <TableCell>50-60€</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Demi-journée</TableCell>
                              <TableCell>80-90€</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-3 text-olive-700">Événementiel</h5>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Type</TableHead>
                              <TableHead>Tarif</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow>
                              <TableCell className="font-medium">Mariage (privatisation weekend)</TableCell>
                              <TableCell>8 000-12 000€</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Séminaire (journée d'étude)</TableCell>
                              <TableCell>120-180€/personne</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Séminaire résidentiel</TableCell>
                              <TableCell>250-320€/personne/jour</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="differentiation">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Stratégie de différenciation</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-medium mb-2 text-olive-700">Approche holistique inédite</h5>
                        <p className="text-olive-700 text-sm">
                          Aucun concurrent ne propose actuellement l'alliance hébergement haut de gamme + patrimoine historique + bien-être + événementiel
                        </p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-olive-700">Philosophie patrimoniale forte</h5>
                        <p className="text-olive-700 text-sm">
                          Valorisation du patrimoine historique, pratiques durables, expérience immersive provençale
                        </p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-olive-700">Design et ambiance "campagne chic"</h5>
                        <p className="text-olive-700 text-sm">
                          Positionnement visuel fort avec matériaux nobles et décoration soignée
                        </p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-olive-700">Services sur mesure</h5>
                        <p className="text-olive-700 text-sm">
                          Adaptés aux différents segments de clientèle (expériences patrimoniales, séjours bien-être, espaces de travail, événements exclusifs)
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="priorities">
                  <AccordionTrigger className="px-6 py-4 hover:bg-cream-50">
                    <h4 className="text-lg font-semibold text-olive-700">Actions prioritaires recommandées</h4>
                  </AccordionTrigger>
                  <AccordionContent className="px-6">
                    <ul className="list-disc pl-5 space-y-2 text-olive-700">
                      <li>Précommercialisation: ouvrir les réservations 6-8 mois avant l'ouverture avec tarifs de lancement</li>
                      <li>Référencement progressif: démarrer par les plateformes haut de gamme avant d'élargir</li>
                      <li>Programme de fidélisation dès la première année d'exploitation</li>
                      <li>Obtention de labels: Qualité Tourisme, Bienvenue à la Ferme, engagements écologiques</li>
                      <li>Mise en place d'indicateurs de performance avec suivi mensuel</li>
                      <li>Développement d'offres pour la basse saison afin de limiter l'impact de la saisonnalité</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketSection;
