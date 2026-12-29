# Sprint TP7 — SoukConnect

## Objectif du sprint

Améliorer l'expérience utilisateur de SoukConnect
en facilitant la recherche de produits et la gestion des favoris.

## Organisation

Le sprint est réalisé individuellement.
Les deux user stories sont développées sur des branches distinctes.

## Sprint backlog

| Story | Fonctionnalité | Points | Responsable | Branche |
|---|---|---|---|---|
| US-33 | Recherche par mots-clés | 3 | Aya | feature/us-33-recherche |
| US-34 | Liste de favoris | 1 | Aya | feature/us-34-favoris |

Charge totale du sprint : 4 points.

## Planification

1. Préparation de l'infrastructure du sprint.
2. Protection de la branche main.
3. Développement de la recherche par mots-clés.
4. Développement de la liste de favoris.
5. Création des pull requests.
6. Auto-évaluation et revue du code par IA.
7. Résolution d'un conflit de fusion.
8. Validation et livraison du TP7.

## Daily

Le suivi du sprint repose sur la vérification régulière
des tâches réalisées, des tâches restantes et des blocages.

## Blocages identifiés

- Absence de binôme pour la revue croisée.
- Impossibilité d'utiliser SonarQube Cloud.

## Stratégie de validation

- Tests unitaires et tests d'acceptation avec Pytest.
- Vérification de la qualité du code avec Ruff.
- Intégration continue avec GitHub Actions.
- Une branche et une pull request par user story.

## Revue de sprint et rétrospective

La revue finale, la rétrospective et le nombre de fusions
sur main seront consignés à la fin du sprint.

## Résolution des conflits de fusion

Lors de la fusion de main dans la branche
feature/us-34-favoris, trois conflits ont été détectés.

| Fichier | Solution |
|---|---|
| README.md | Conservation des deux fonctionnalités |
| IA.md | Conservation de la documentation des deux US |
| outils.py | Conservation des fonctions et des docstrings |

La résolution a été réalisée dans Visual Studio Code.

Une erreur Ruff W292 liée à l'absence de retour à la
ligne en fin de fichier a également été identifiée.

Après la fusion locale, les 174 tests ont réussi
avec une couverture globale de 91,57 %.

Cette étape a permis de comprendre la gestion des
conflits Git et l'importance de l'intégration continue.

## Revue du sprint

Deux fonctionnalités ont été développées :

- US-33 : recherche par mots-clés.
- US-34 : liste de favoris limitée à 50 produits.

### Résultats

| Indicateur | Résultat |
|---|---|
| User stories développées | 2 |
| Points développés | 4 |
| Nouveaux tests | 22 |
| Tests globaux | 174 |
| Couverture globale | 91,57 % |
| Couverture minimale exigée | 80 % |

## Rétrospective

### Commencer

- Vérifier les fichiers avant chaque commit.
- Anticiper les conflits entre les branches.
- Renforcer les tests des cas limites.

### Arrêter

- Fusionner une pull request avant sa revue.
- Oublier les vérifications Ruff avant un push.

### Continuer

- Utiliser une branche par fonctionnalité.
- Appliquer la méthode TDD.
- Utiliser GitHub Actions.
- Documenter l'assistance de l'intelligence artificielle.

## Bilan

Ce sprint a permis de mettre en pratique le développement
agile, la gestion des branches, les pull requests,
les tests automatisés et la résolution des conflits.

Le travail a été réalisé individuellement.
La revue croisée humaine reste non réalisée.