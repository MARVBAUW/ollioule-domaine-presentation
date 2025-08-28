# Template de Site Web - Projet Business

## Description

Ce template a été créé à partir du projet "Domaine du Clochet" pour permettre la création rapide de sites web de présentation de projets business, particulièrement adaptés aux secteurs :
- Agrotourisme
- Hébergement et tourisme
- Projets immobiliers
- Activités de loisirs
- Secteurs avec forte composante géographique

## Stack Technique

- **Framework** : React 18 + TypeScript
- **Build Tool** : Vite
- **Styling** : Tailwind CSS + ShadCN/ui
- **Maps** : Mapbox GL
- **Icons** : Lucide React
- **PDF Generation** : jsPDF
- **Animations** : CSS + Tailwind

## Installation

```bash
# Cloner le template
git clone [URL] nom-de-votre-projet
cd nom-de-votre-projet

# Installer les dépendances
npm install

# Démarrer en développement
npm run dev
```

## Configuration Rapide

### 1. Configuration Principale
Modifiez le fichier `src/config/siteConfig.ts` avec vos données :

```typescript
export const siteConfig = {
  projectName: "Votre Nom de Projet",
  projectShortName: "Nom Court",
  tagline: "Votre slogan",
  // ... autres configurations
};
```

### 2. Images et Médias
- Placez vos images dans `public/photos/`
- Suivez les instructions dans `public/photos/README_PHOTOS.md`
- Mettez à jour les chemins dans `siteConfig.ts`

### 3. Package.json
Modifiez les informations du projet dans `package.json` :

```json
{
  "name": "votre-nom-de-projet",
  "description": "Description de votre projet"
}
```

## Structure du Template

```
ollioule-web-template/
├── src/
│   ├── config/
│   │   └── siteConfig.ts          # ⭐ CONFIGURATION PRINCIPALE
│   ├── components/
│   │   ├── Header.tsx             # Section hero avec image
│   │   ├── ProjectSection.tsx     # Description détaillée du projet
│   │   ├── MarketSection.tsx      # Analyse de marché
│   │   ├── FinancialSection.tsx   # Données financières
│   │   ├── ContactSection.tsx     # Formulaire de contact
│   │   ├── Footer.tsx             # Pied de page
│   │   ├── DomainMap.tsx          # Carte interactive
│   │   └── Navigation.tsx         # Menu de navigation
│   ├── pages/
│   │   ├── Index.tsx              # Page principale
│   │   └── NotFound.tsx           # Page 404
│   └── utils/
│       └── downloadUtils.ts       # Génération PDF
├── public/
│   ├── photos/                    # 🖼️ VOS IMAGES ICI
│   │   ├── hero-placeholder.jpg   # Image principale
│   │   └── README_PHOTOS.md       # Guide des images
│   ├── favicon.ico               # Votre favicon
│   └── robots.txt
├── README_TEMPLATE.md            # Cette documentation
└── package.json
```

## Checklist de Personnalisation

### ✅ Configuration de Base
- [ ] Modifier `src/config/siteConfig.ts` avec vos données
- [ ] Changer le nom dans `package.json`
- [ ] Modifier le title dans `index.html`
- [ ] Remplacer `favicon.ico`

### ✅ Contenu et Images
- [ ] Ajouter votre image hero dans `public/photos/`
- [ ] Ajouter vos images de galerie
- [ ] Créer vos documents PDF si nécessaire
- [ ] Vérifier tous les liens d'images

### ✅ Couleurs et Design (optionnel)
- [ ] Adapter la palette dans `tailwind.config.ts`
- [ ] Modifier les couleurs beige/olive si nécessaire
- [ ] Personnaliser les animations

### ✅ Fonctionnalités
- [ ] Configurer Mapbox (clé API)
- [ ] Tester le formulaire de contact
- [ ] Vérifier la génération PDF
- [ ] Tester sur mobile

## Variables de Configuration Principales

### Identité
```typescript
projectName: "Nom complet du projet"
projectShortName: "Nom court"  
projectType: "Type d'activité"
tagline: "Slogan accrocheur"
```

### Localisation
```typescript
location: {
  city: "Ville",
  department: "Département", 
  coordinates: { lat: X.XXXX, lng: X.XXXX }
}
```

### Services
```typescript
services: {
  accommodation1: "Type hébergement 1",
  accommodation2: "Type hébergement 2",
  activities: "Activités proposées",
  events: "Services événementiels"
}
```

### Contact
```typescript
address: {
  street: "Rue",
  postalCode: "Code postal",
  city: "Ville"
}
```

## Personnalisation Avancée

### Ajouter une Nouvelle Section
1. Créer le composant dans `src/components/`
2. L'importer dans `src/pages/Index.tsx`
3. Ajouter les variables dans `siteConfig.ts`
4. Mettre à jour la navigation si nécessaire

### Modifier les Couleurs
Les couleurs sont définies dans `tailwind.config.ts` :
- **beige** : couleurs principales
- **olive** : couleurs secondaires  
- **cream** : couleurs d'accent

### Changer la Carte
Configurez votre clé Mapbox dans `siteConfig.ts` :
```typescript
technical: {
  apiKeys: {
    mapbox: "votre_cle_mapbox"
  }
}
```

## Sections Disponibles

### 1. Header/Hero
- Image de fond
- Titre principal
- Slogan
- Bouton CTA

### 2. Projet
- Description détaillée
- Vision et concept
- Valeurs et positionnement

### 3. Marché
- Analyse du marché local
- Statistiques sectorielles
- Positionnement concurrentiel

### 4. Financier
- Données financières
- Projections
- Modèle économique

### 5. Contact
- Formulaire de contact
- Coordonnées
- Carte interactive

## Commandes Utiles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Preview du build
npm run preview

# Linting
npm run lint
```

## Support et Personnalisation

Ce template est conçu pour être :
- ✅ **Flexible** : Facilement adaptable à différents secteurs
- ✅ **Responsive** : Optimisé mobile/desktop
- ✅ **SEO-friendly** : Meta tags configurables
- ✅ **Performant** : Images optimisées, code splitté
- ✅ **Accessible** : Bonnes pratiques d'accessibilité

## Problèmes Fréquents

### Images ne s'affichent pas
- Vérifiez les chemins dans `siteConfig.ts`
- Assurez-vous que les images sont dans `public/photos/`

### Carte ne fonctionne pas
- Configurez votre clé API Mapbox
- Vérifiez les coordonnées GPS

### Erreurs TypeScript
- Vérifiez la cohérence des types dans `siteConfig.ts`
- Assurez-vous que toutes les propriétés sont définies

## Historique

- **Template créé** : Août 2025
- **Projet source** : Domaine du Clochet (Haras dans le Var)
- **Version** : 1.0.0

---

**Bon développement ! 🚀**

*Pour toute question technique, référez-vous aux commentaires dans le code ou créez une issue.*