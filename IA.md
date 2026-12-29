# Journal IA

Règle d'or : je dois pouvoir expliquer chaque ligne que je commite.
Une entrée par usage en zone orange (et par usage notable en zone verte).

| Date | TP | Outil | Prompt (résumé) | Gardé | Modifié ou rejeté, et pourquoi | Vérifié par |
|---|---|---|---|---|---|---|
| 2026-09-15 | TP1 | Assistant de l'établissement | « Explique la différence entre git add et git commit » | L'explication des zones | Rien : confirmée par le chapitre 2 de Pro Git | Lecture de la doc |

<<<<<<< HEAD
## TP7 — US-34 : Liste de favoris

L'intelligence artificielle a été utilisée pour proposer
les tests d'acceptation, implémenter la classe ListeFavoris,
gérer les doublons et appliquer la limite de 50 produits.

### Résultats des vérifications

- Tests spécifiques US-34 : 12 tests réussis.
- Tests globaux : 164 tests réussis en 0,77 seconde.
- Ruff : aucune erreur.
- Formatage : 48 fichiers conformes.

Les tests ont été proposés avec une assistance IA.
La conformité aux critères d'acceptation originaux
de l'enseignant reste à vérifier.
=======
## Audit d'une hiérarchie générée par l'IA

### 1. Prompt utilisé

« Modélise les produits et les paiements de SoukConnect en Python orienté objet. »

### 2. Défauts identifiés

**1. Héritage sur quatre niveaux**

Le code utilise une hiérarchie trop profonde entre Produit, ProduitAlimentaire, ProduitArtisanal et ProduitArtisanalLocal. Cela rend le code plus complexe.

**2. Getters et setters inutiles**

Les méthodes get_nom(), set_nom(), get_prix() et set_prix() sont utilisées pour tous les attributs sans nécessité particulière. Cela ajoute du code inutile.

**3. Classe GestionnaireBoutique fourre-tout**

Cette classe gère à la fois les produits, l'affichage et les paiements. Elle possède trop de responsabilités.

**4. Utilisation de isinstance()**

La méthode effectuer_paiement() vérifie le type de paiement avec plusieurs conditions. Le polymorphisme serait une meilleure solution.

**5. Noms vagues**

Les variables data et manager ne sont pas assez explicites. Il serait préférable d'utiliser des noms comme produits et nom_boutique.

**6. Utilisation de float pour les prix**

Le code utilise float pour représenter les prix. Pour les calculs financiers, Decimal est préférable afin d'éviter les erreurs de précision.

### 3. Améliorations proposées

- Simplifier la hiérarchie d'héritage.
- Utiliser les propriétés uniquement lorsqu'elles sont nécessaires.
- Séparer la gestion des produits et celle des paiements.
- Utiliser le polymorphisme pour les différents moyens de paiement.
- Choisir des noms explicites.
- Utiliser Decimal pour tous les montants financiers.

### 4. Conclusion

L'audit montre que le code généré par l'IA doit être vérifié avant son utilisation. Une bonne conception orientée objet doit être simple, claire, maintenable et respecter les responsabilités de chaque classe.

## TP7 — US-33 : Recherche par mots-clés

L'intelligence artificielle a été utilisée pour :

- Proposer les tests d'acceptation de la recherche.
- Implémenter un index inversé.
- Développer la recherche multi-mots.
- Corriger les erreurs d'importation.
- Accompagner la démarche TDD.

La fonctionnalité a été vérifiée localement avec Pytest.
Les dix tests spécifiques à l'US-33 sont validés.

Les tests proposés par l'IA restent à comparer
aux critères d'acceptation originaux de l'US-33.
>>>>>>> origin/main
