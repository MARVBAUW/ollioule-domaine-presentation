# Dossier Photos - Template

## Images à Remplacer

### Image Principal (Hero)
- **Fichier** : `hero-placeholder.jpg` 
- **Usage** : Arrière-plan de la section header principale
- **Format recommandé** : JPG, 1920x1080px minimum
- **Variable config** : `siteConfig.media.heroImage`

### Images de Galerie
Créez vos propres images selon vos besoins :
- `gallery-1.jpg`, `gallery-2.jpg`, etc.
- Format recommandé : JPG, 800x600px minimum

### Images Avant/Après (optionnel)
- `avant.jpg` - Photo "avant" de votre projet
- `apres.jpg` - Photo "après" de votre projet
- Variables config : `siteConfig.media.gallery.beforeAfter`

### Documents PDF
- `brochure.pdf` - Brochure principale
- `business-plan.pdf` - Business plan (optionnel)
- Variables config : `siteConfig.media.documents`

### Logo (optionnel)
- `logo.png` - Logo de votre projet
- Format recommandé : PNG transparent, 300x300px maximum

## Fichiers Conservés
- `placeholder.svg` - Placeholder générique (ne pas modifier)
- `favicon.ico` - Icône du site (remplacez par votre favicon)

## Instructions
1. Supprimez les fichiers placeholder après avoir ajouté vos vraies images
2. Mettez à jour les chemins dans `siteConfig.ts`
3. Vérifiez que tous les liens fonctionnent correctement

## Formats Recommandés
- **Photos** : JPG (meilleure compression)
- **Logos/Icons** : PNG (transparence)
- **Documents** : PDF
- **Taille max recommandée** : 2MB par image pour de bonnes performances