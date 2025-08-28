# Tests du Template

## Test avec Données Fictives

Pour tester le template avec des données fictives réalistes :

### 1. Backup de la Configuration Originale
```bash
# Sauvegarder la config template
cp src/config/siteConfig.ts src/config/siteConfig-backup.ts
```

### 2. Utiliser la Configuration de Test
```bash
# Copier la config de test
cp src/config/siteConfig-test.ts src/config/siteConfig.ts
```

### 3. Installer et Tester
```bash
# Installer les dépendances (si pas déjà fait)
npm install

# Démarrer en mode développement
npm run dev
```

### 4. Vérifications à Effectuer

#### ✅ Affichage et Navigation
- [ ] Header : titre "Villa Méditerranéenne Ollioule" s'affiche
- [ ] Navigation entre sections fonctionne
- [ ] Image hero (placeholder) se charge
- [ ] Responsive design (mobile/desktop)

#### ✅ Contenu Dynamique
- [ ] Footer : nom du projet correct
- [ ] Contact : adresse d'Ollioule s'affiche
- [ ] Toutes les variables de config sont utilisées
- [ ] Pas de placeholder "PLACEHOLDER_XXX" visible

#### ✅ Fonctionnalités
- [ ] Carte : centrée sur Ollioule (coordonnées 43.1389, 5.8497)
- [ ] Formulaire de contact affichage correct
- [ ] Boutons et liens fonctionnent
- [ ] Animations CSS opérationnelles

#### ✅ Erreurs Console
- [ ] Aucune erreur JavaScript
- [ ] Aucune erreur de chargement d'images
- [ ] Types TypeScript corrects

### 5. Problèmes Fréquents et Solutions

**Images ne s'affichent pas :**
- Vérifiez que `hero-placeholder.jpg` existe dans `public/photos/`
- Contrôlez les chemins dans `siteConfig.ts`

**Erreurs TypeScript :**
- Vérifiez que toutes les propriétés de `siteConfig` sont définies
- Utilisez les types corrects (string, number, etc.)

**Carte ne fonctionne pas :**
- Coordonnées GPS au bon format (lat: number, lng: number)
- Clé Mapbox configurée (pour production)

### 6. Restaurer la Configuration Template
```bash
# Restaurer la config originale
cp src/config/siteConfig-backup.ts src/config/siteConfig.ts
```

## Test de Build de Production

### 1. Build du Projet
```bash
npm run build
```

### 2. Vérifications Build
- [ ] Build réussit sans erreur
- [ ] Taille du bundle raisonnable
- [ ] Pas d'erreurs TypeScript

### 3. Preview du Build
```bash
npm run preview
```

### 4. Tests de Performance
- [ ] Temps de chargement < 3 secondes
- [ ] Images optimisées
- [ ] CSS et JS minifiés

## Validation Template Complet

### ✅ Structure
- [ ] Tous les composants importent `siteConfig`
- [ ] Pas de données hardcodées restantes
- [ ] Documentation complète (README_TEMPLATE.md)
- [ ] Guide d'implémentation présent

### ✅ Flexibilité
- [ ] Template adaptable à différents secteurs
- [ ] Configuration centralisée fonctionnelle
- [ ] Images interchangeables facilement
- [ ] Sections modulaires

### ✅ Qualité Code
- [ ] Types TypeScript cohérents
- [ ] Code propre et commenté
- [ ] Pas de dépendances inutiles
- [ ] Conventions de nommage respectées

## Résultats Attendus

Après test avec la configuration fictive, vous devriez voir :
- **Header :** "Villa Méditerranéenne Ollioule" avec tagline
- **Footer :** Copyright "Villa Méditerranéenne Ollioule"
- **Contact :** Adresse "123 Avenue de Provence, 83190 Ollioule"
- **Carte :** Centrée sur Ollioule
- **Contenu :** Thème "hébergement de luxe" adapté

## Rapport de Test

Créez un rapport avec :
- [ ] Screenshots du site fonctionnel
- [ ] Liste des erreurs rencontrées
- [ ] Améliorations suggérées
- [ ] Confirmation que le template est prêt

---

**Le template est validé quand tous les tests passent avec succès ! ✅**