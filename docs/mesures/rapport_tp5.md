# Rapport de mesures — TP5 : Recherche par fourchette de prix

## 1. Résultats expérimentaux

Le tableau suivant présente le temps moyen d'une requête pour trois méthodes de recherche, selon le nombre de produits.

| Nombre de produits (n) | Hauteur de l'arbre | Recherche linéaire (ms) | Arbre binaire (ms) | Liste triée + bisect (ms) |
|---:|---:|---:|---:|---:|
| 1 000 | 23 | 0,0728 | 0,0025 | 0,0008 |
| 10 000 | 30 | 0,6521 | 0,0040 | 0,0009 |
| 100 000 | 39 | 7,0232 | 0,0023 | 0,0011 |

## 2. Comparaison entre prédictions et mesures

La recherche linéaire a une complexité théorique en O(n), car elle parcourt tous les produits. Les mesures confirment cette prédiction : lorsque le nombre de produits est multiplié par 10, le temps de recherche augmente fortement. Par exemple, il passe de 0,0728 ms pour 1 000 produits à 7,0232 ms pour 100 000 produits.

L'arbre binaire de recherche a une complexité en O(h + k), où h représente sa hauteur et k le nombre de produits trouvés. Dans nos mesures, sa hauteur reste relativement faible (23 à 39 niveaux), et son temps de recherche reste très bas, entre 0,0023 et 0,0040 ms par requête.

La méthode utilisant une liste triée et `bisect` est également très rapide. Elle présente les meilleurs temps mesurés, entre 0,0008 et 0,0011 ms par requête, grâce à la recherche dichotomique.

## 3. Explication des écarts

Les résultats réels ne correspondent pas toujours exactement aux prédictions théoriques. Les constantes liées à l'implémentation, le cache du processeur et le coût des comparaisons entre objets `Decimal` influencent les temps mesurés. Les petites différences entre les mesures de l'arbre peuvent également provenir du bruit expérimental et de la précision du chronométrage.

Un arbre binaire classique n'est pas toujours équilibré. Lorsque les prix sont insérés dans l'ordre croissant, il devient dégénéré : sa hauteur atteint 1 000, 2 000 puis 4 000 niveaux pour les tailles testées. Sa construction devient alors beaucoup plus lente.

## 4. Recommandation

Pour l'écran « produits entre 100 et 300 DH », je recommande une liste triée avec `bisect` si le catalogue est principalement consulté et rarement modifié, car cette méthode est la plus rapide dans nos mesures. Si les insertions et les suppressions fréquentes rendent un arbre plus adapté, il faut utiliser un arbre équilibré, par exemple un AVL, afin de conserver une hauteur logarithmique et d'éviter la dégénérescence.

![Courbe des performances TP5](courbe_tp5.png)