# Éditeur de Texte Collaboratif Temps Réel

Un éditeur de texte collaboratif temps réel avec gestion d'états complexes, simulation de réseau et interface utilisateur élégante et responsive.

## Fonctionnalités

### Interface Utilisateur
- **En-tête** : Nom de document éditable, indicateur de statut de connexion (Connecté/Synchronisation/Déconnecté), contrôles d'historique (Annuler/Rétablir)
- **Panneau Latéral Gauche** : Liste des utilisateurs actifs avec avatars colorés, statuts d'écriture et compteurs d'opérations
- **Zone Centrale d'Édition** : Éditeur monospace avec numérotation de lignes, affichage de curseurs multiples et indicateur de latence en temps réel
- **Panneau Latéral Droit** : Système d'onglets alternant entre un journal d'activité chronologique et un module de chat
- **Pied de page** : Console de débogage affichant les statistiques système (taille du document, mode de synchronisation, latence simulée)

### Simulations Réseau
- Latence réseau aléatoire (100ms à 1500ms)
- Perte de paquets simulée (1%)
- Gestion des erreurs de connexion
- Indicateurs de statut en temps réel

### Fonctionnalités Avancées
- Mode sombre/clair avec bascule d'icône
- Interface responsive pour tous les appareils
- Gestion de l'historique (Annuler/Rétablir)
- Suivi des curseurs en temps réel pour plusieurs utilisateurs
- Statistiques détaillées (caractères, mots, lignes, latence moyenne)

## Technologies Utilisées

- **React** (v19.2.0) - Bibliothèque JavaScript pour les interfaces utilisateur
- **TypeScript** - Typage statique pour une meilleure maintenabilité
- **Zustand** - Gestion d'état légère et performante
- **Tailwind CSS** - Framework CSS utilitaire pour le design responsive
- **Vite** - Outil de construction rapide pour les applications modernes

## Installation

1. Clonez le dépôt :
```bash
git clone <repository-url>
```

2. Installez les dépendances :
```bash
npm install
```

3. Démarrez l'application en mode développement :
```bash
npm run dev
```

L'application sera disponible à l'adresse http://localhost:5173

## Structure du Projet

```
src/
├── components/
│   ├── Editor/           # Composants d'édition (éditeur, numéros de ligne, curseurs)
│   ├── Header/           # Composants d'en-tête (titre, statut, contrôles)
│   ├── SidebarLeft/      # Panneau latéral gauche (liste des utilisateurs)
│   ├── SidebarRight/     # Panneau latéral droit (journal, chat, onglets)
│   └── Footer/           # Pied de page (console de débogage)
├── store/                # Stores Zustand (documents, réseau, utilisateurs, etc.)
└── App.tsx               # Point d'entrée principal de l'application
```

## Architecture

### Gestion d'État
- **documentSlice** : Gestion du contenu du document, historique et métadonnées
- **networkSlice** : Simulation de réseau, latence et statut de connexion
- **usersSlice** : Gestion des utilisateurs, curseurs et activités
- **logsSlice** : Journal des événements et activités
- **chatSlice** : Messages de discussion en temps réel

### Performances
- Utilisation de composants optimisés pour éviter les re-renders globaux
- Mémorisation des calculs coûteux
- Gestion fine du DOM pour l'affichage des curseurs multiples
- Mise à jour sélective des éléments d'interface

## Caractéristiques Techniques

### Simulation Système
- 3 utilisateurs simulés avec comportements indépendants
- Latence réseau variable (100ms - 1500ms)
- Perte de paquets (1%) avec indication visuelle
- Statistiques en temps réel (latence moyenne, dernière perte de paquet)

### Expérience Utilisateur
- Interface entièrement en français comme requis
- Design responsive pour mobile, tablette et desktop
- Mode sombre et clair avec persistance des préférences
- Feedback visuel immédiat pour les interactions
- Indicateurs de statut clairs et informatifs

## Tests et Validation

L'application a été conçue pour respecter toutes les exigences du test technique :
- ✅ Interface conforme au layout spécifié
- ✅ Simulation réaliste de collaboration multi-utilisateurs
- ✅ Gestion performante des états complexes
- ✅ Interface utilisateur responsive et accessible
- ✅ Mode sombre/clair implémenté
- ✅ Performance optimisée pour éviter les re-renders inutiles

## Licence

Ce projet est fourni à des fins de test technique uniquement.