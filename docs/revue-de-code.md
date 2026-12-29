# Revue de code — TP7 SoukConnect

## 1. Organisation

Le TP7 est réalisé individuellement avec une assistance
par intelligence artificielle.

La revue porte sur les deux user stories développées :
US-33 (recherche) et US-34 (favoris).

## 2. Revue de l'US-33

### Points positifs

- Utilisation d'un index inversé.
- Normalisation des accents et des majuscules.
- Utilisation des ensembles pour éviter les doublons.
- Recherche multi-mots par intersection.
- Dix tests spécifiques réussis.

### Points d'amélioration

- Ajouter des tests pour la suppression d'un produit.
- Tester la mise à jour d'un produit déjà indexé.
- Vérifier l'intégration avec la classe Catalogue.

## 3. Revue de l'US-34

### Points positifs

- Utilisation d'un dictionnaire sans doublons.
- Respect de la limite de 50 produits.
- Conservation de l'ordre d'insertion.
- Protection de la liste interne.
- Douze tests spécifiques réussis.

### Points d'amélioration

- Vérifier la validité des SKU ajoutés.
- Envisager une exception métier spécifique.
- Vérifier l'intégration avec la classe Client.

## 4. Résultats des vérifications

| Indicateur | Résultat |
|---|---|
| Tests globaux | 174 réussis |
| Couverture globale | 91,57 % |
| Couverture US-33 | 83 % |
| Couverture US-34 | 100 % |
| Seuil minimal | 80 % atteint |

## 5. Corrections réalisées

- Correction des erreurs d'importation.
- Ajout des fonctions de normalisation.
- Résolution des conflits de fusion.
- Correction de l'erreur Ruff W292.

## 6. Conclusion

Les deux modules passent les tests proposés.
Les améliorations identifiées pourront être traitées
dans une prochaine itération.

La revue croisée humaine et l'analyse SonarQube Cloud
n'ont pas été réalisées.

La revue de l'US-33 est rétrospective, car sa pull request
a été fusionnée avant la revue finale.

Les critères d'acceptation originaux de l'enseignant
restent à comparer aux tests proposés par l'IA.