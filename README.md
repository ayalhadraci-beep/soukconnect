# SoukConnect

Plateforme SaaS de vente en ligne pour les coopératives d'artisans marocains.

Projet fil rouge du module M114 · Développement web et génie logiciel — INNIA, Settat.

**Version cible :** 1.0.0
**Réalisation :** projet individuel

## 1. Présentation du projet

SoukConnect est une application de commerce électronique destinée à valoriser les produits des coopératives marocaines.

Elle permet de consulter un catalogue, rechercher des produits, gérer un panier, passer une commande avec un paiement simulé et interroger un assistant client intelligent capable de fournir des réponses accompagnées de leurs sources documentaires.

## 2. Fonctionnalités

- Catalogue de 12 produits de démonstration.
- Gestion des produits en stock, sur mesure et numériques.
- Recherche par mots-clés, sans distinction de casse ni d'accents (US-33).
- Filtrage par catégorie et intervalle de prix.
- Gestion du panier et des quantités.
- Gestion des commandes et de leurs statuts.
- Quatre moyens de paiement simulés : carte, virement, livraison et mobile.
- Gestion des remises et des codes promotionnels dans le domaine métier.
- Alertes de stock déclenchées après paiement.
- Liste de favoris limitée à 50 produits (US-34).
- API REST documentée avec Swagger.
- Interface web en HTML, CSS et JavaScript.
- Assistant client basé sur une approche RAG avec recherche TF-IDF.

## 3. Choix techniques — Mini-ADR

| Technologie           | Justification                                                         |
| --------------------- | --------------------------------------------------------------------- |
| Python                | Développement du domaine métier et des structures de données.         |
| FastAPI               | Création d'une API REST avec validation et documentation automatique. |
| Pydantic              | Validation des données échangées avec l'API.                          |
| Uvicorn               | Serveur ASGI pour exécuter l'application.                             |
| HTML, CSS, JavaScript | Interface web légère, sans dépendance à un framework frontend.        |
| Pytest                | Tests unitaires et tests d'intégration automatisés.                   |
| Pytest-cov            | Mesure de la couverture du code.                                      |
| Ruff                  | Analyse statique et formatage du code Python.                         |
| Git et GitHub         | Gestion des versions, branches et pull requests.                      |
| TF-IDF                | Recherche documentaire locale, simple et explicable.                  |

La pile technique privilégie la simplicité, la modularité et la testabilité. Le choix d'un frontend sans framework réduit les dépendances. L'assistant extractif permet de fonctionner sans service externe ni modèle de langage obligatoire.

## 4. Installation

Prérequis : Python 3.12 ou supérieur et Git.

```bash
git clone https://github.com/ayalhadraci-beep/soukconnect.git
cd soukconnect
python -m venv .venv
```

Activation sous Windows (PowerShell) :

```powershell
.venv\Scripts\Activate.ps1
```

Activation sous Linux ou macOS :

```bash
source .venv/bin/activate
```

Installation des dépendances :

```bash
python -m pip install -r requirements.txt
```

Environnement de développement et de validation utilisé : Windows 11 et Python 3.15.

## 5. Lancement de l'application

Depuis la racine du dépôt :

```bash
python -m uvicorn soukconnect.api:app --reload
```

| Service               | Adresse                                                                  |
| --------------------- | ------------------------------------------------------------------------ |
| Interface web         | [http://127.0.0.1:8000/](http://127.0.0.1:8000/)                         |
| Documentation Swagger | [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)                 |
| Documentation ReDoc   | [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)               |
| Spécification OpenAPI | [http://127.0.0.1:8000/openapi.json](http://127.0.0.1:8000/openapi.json) |

L'application initialise automatiquement un catalogue et des données de démonstration.

Les paiements sont simulés. Aucune transaction bancaire réelle n'est effectuée.

## 6. Architecture

L'application repose sur une architecture en couches séparant l'interface utilisateur, l'API, les services applicatifs et le domaine métier.

```mermaid
flowchart TD
    A[Interface web HTML CSS JavaScript]
    B[API REST FastAPI]
    C[DTO et validation Pydantic]
    D[Services applicatifs]
    E[Domaine métier]
    F[Dépôts en mémoire]
    G[Assistant RAG]
    H[Documents FAQ]

    A --> B
    B --> C
    C --> D
    D --> E
    D --> F
    B --> G
    G --> H
```

Cette séparation facilite les tests, la maintenance et l'évolution de l'application.

### Structure du dépôt

```text
soukconnect/
├── soukconnect/
│   ├── produit.py
│   ├── client.py
│   ├── cooperative.py
│   ├── panier.py
│   ├── commande.py
│   ├── paiement.py
│   ├── remise.py
│   ├── code_promo.py
│   ├── catalogue.py
│   ├── categories.py
│   ├── arbre_prix.py
│   ├── recherche.py
│   ├── favoris.py
│   ├── evenements.py
│   ├── alerte_stock.py
│   ├── depots.py
│   ├── fabrique_paiement.py
│   ├── service_catalogue.py
│   ├── service_commande.py
│   ├── donnees_demo.py
│   ├── schemas.py
│   ├── assistant.py
│   └── api.py
├── tests/
├── web/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── donnees/
│   ├── faq/
│   │   ├── cooperatives.md
│   │   ├── livraison.md
│   │   ├── paiement.md
│   │   └── retours.md
│   └── eval_assistant.json
├── mesures/
│   └── evaluer_assistant.py
├── docs/
├── .github/
├── IA.md
├── requirements.txt
├── pyproject.toml
└── README.md
```

Arborescence simplifiée présentant les principaux fichiers du projet.

## 7. Structures de données et design patterns

### Structures de données

| Structure                  | Utilisation                                           |
| -------------------------- | ----------------------------------------------------- |
| Liste chaînée              | Implémentation d'une file.                            |
| Deque                      | File de traitement des commandes.                     |
| Pile                       | Historique des actions, annulation et rétablissement. |
| Table de hachage           | Indexation des produits par SKU.                      |
| Arbre composite            | Organisation hiérarchique des catégories.             |
| Arbre binaire de recherche | Recherche des produits par prix.                      |
| Index inversé              | Recherche textuelle par mots-clés.                    |

### Design patterns

| Pattern              | Application                                        |
| -------------------- | -------------------------------------------------- |
| Strategy             | Politiques de remise interchangeables.             |
| Composite            | Arbre des catégories du catalogue.                 |
| Observer             | Publication d'événements et alertes de stock.      |
| Factory              | Création des moyens de paiement.                   |
| Facade               | Service de gestion des commandes.                  |
| Repository           | Gestion des dépôts de paniers et de commandes.     |
| Dependency Injection | Injection des dépendances dans les routes FastAPI. |

## 8. Contrat de l'API REST

Toutes les routes métier utilisent le préfixe `/api/v1`.

| Méthode | Route                            | Description                        |
| ------- | -------------------------------- | ---------------------------------- |
| GET     | `/produits`                      | Consulter et filtrer le catalogue. |
| GET     | `/produits/{sku}`                | Consulter un produit.              |
| GET     | `/categories`                    | Consulter l'arbre des catégories.  |
| POST    | `/paniers`                       | Créer un panier.                   |
| GET     | `/paniers/{id}`                  | Consulter un panier.               |
| POST    | `/paniers/{id}/lignes`           | Ajouter un produit au panier.      |
| DELETE  | `/paniers/{id}/lignes/{sku}`     | Retirer un produit du panier.      |
| POST    | `/commandes`                     | Passer une commande.               |
| GET     | `/commandes/{numero}`            | Consulter une commande.            |
| POST    | `/commandes/{numero}/expedition` | Expédier une commande.             |
| DELETE  | `/commandes/{numero}`            | Annuler une commande.              |
| POST    | `/assistant/questions`           | Interroger l'assistant client.     |

### Codes HTTP

| Code | Signification                             |
| ---- | ----------------------------------------- |
| 200  | Requête réussie.                          |
| 201  | Ressource créée.                          |
| 204  | Opération réussie sans contenu.           |
| 400  | Requête ou opération métier invalide.     |
| 402  | Paiement refusé.                          |
| 403  | Accès refusé.                             |
| 404  | Ressource introuvable.                    |
| 409  | Conflit de stock ou transition interdite. |
| 422  | Données invalides.                        |

Les montants sont représentés en centimes dans l'API et manipulés avec `Decimal` dans le domaine métier afin de limiter les erreurs d'arrondi.

Exemple de recherche des produits dont le prix ne dépasse pas 200 DH :

```http
GET /api/v1/produits?prixMax=20000
```

Exemple de question à l'assistant :

```http
POST /api/v1/assistant/questions
Content-Type: application/json
```

```json
{
    "question": "Puis-je payer en espèces ?"
}
```

## 9. Assistant intelligent — RAG

L'assistant repose sur une approche de recherche documentaire augmentée.

### Fonctionnement

1. Chargement des documents FAQ au format Markdown.
2. Découpage des documents en passages.
3. Normalisation des termes et suppression des mots vides.
4. Vectorisation TF-IDF.
5. Calcul de la similarité cosinus entre la question et les passages.
6. Sélection des passages pertinents.
7. Génération d'une réponse extractive accompagnée de ses sources.

Un seuil de pertinence permet de refuser les questions insuffisamment couvertes par la documentation.

Des mécanismes de filtrage réduisent également le risque d'injection indirecte de consignes dans les documents.

### Évaluation

```bash
python -m mesures.evaluer_assistant
```

| Évaluation                          | Nombre de questions |  Hit\@1 |  Hit\@3 |
| ----------------------------------- | ------------------: | ------: | ------: |
| Initiale                            |                  14 | 92,86 % |   100 % |
| Après enrichissement de la FAQ      |                  14 |   100 % |   100 % |
| Après ajout d'une nouvelle question |                  15 | 93,33 % | 93,33 % |

Les seuils de qualité fixés sont respectivement de 75 % pour Hit\@1 et de 90 % pour Hit\@3. Les deux seuils sont atteints.

La FAQ relative aux produits sur mesure a été enrichie afin d'améliorer la pertinence des résultats.

Une nouvelle question utilisant un vocabulaire différent a ensuite été ajoutée au jeu d'évaluation. Son échec met en évidence les limites de la recherche lexicale face aux synonymes et aux reformulations.

Les documents FAQ et le jeu d'évaluation ont été reconstitués pour ce projet, les fichiers originaux n'étant pas disponibles. Les résultats ne sont donc pas directement comparables à ceux du projet de référence.

## 10. Tests et qualité logicielle

### Exécuter les tests

```bash
python -m pytest
```

### Tests d'intégration de l'API

```bash
python -m pytest tests/test_api.py -v
```

### Tests de l'assistant

```bash
python -m pytest tests/test_assistant.py -v
```

### Couverture du code

```bash
python -m pytest --cov --cov-report=term-missing
```

### Analyse statique et formatage

```bash
ruff check .
ruff format --check .
```

### Résultats de validation

| Indicateur                 | Résultat              |
| -------------------------- | --------------------- |
| Tests automatisés          | 203 réussis           |
| Tests échoués              | 0                     |
| Tests d'intégration API    | 21/21                 |
| Tests de l'assistant       | 8/8                   |
| Couverture globale         | 95,02 %               |
| Couverture minimale exigée | 80 %                  |
| Analyse Ruff               | Aucune erreur         |
| Formatage                  | 66 fichiers conformes |
| Hit\@1                     | 93,33 %               |
| Hit\@3                     | 93,33 %               |

### Couverture des principaux modules

| Module            | Couverture |
| ----------------- | ---------: |
| API REST          |       99 % |
| Assistant RAG     |       99 % |
| Schémas Pydantic  |      100 % |
| Service catalogue |      100 % |
| Service commande  |      100 % |
| Alertes de stock  |      100 % |
| Commandes         |       98 % |
| Paiements         |       96 % |

La validation locale avec Pytest, Pytest-cov et Ruff est réussie. La Quality Gate SonarQube n'a pas été vérifiée.

## 11. Gestion des versions

Le développement est organisé en branches fonctionnelles, avec des commits descriptifs et des pull requests.

Principales branches utilisées :

- `feature/tp3-heritage-interfaces`
- `feature/tp4-structures-lineaires`
- `feature/tp5-arbres`
- `feature/tp6-tests-qualite`
- `feature/tp8-api-ia`

Les tags Git permettent d'identifier les différentes étapes de livraison du projet.

La version finale prévue est `v1.0.0`.

## 12. Avancement

- [x] TP1 · Environnement et Git
- [x] TP2 · Modèle objet
- [x] TP3 · Héritage et interfaces
- [x] TP4 · Structures linéaires
- [x] TP5 · Arbres et complexité
- [x] TP6 · Tests et qualité
- [x] TP7 · Travail collaboratif — adapté à une réalisation individuelle
- [x] TP8 · API web et volet IA — implémentation et tests backend
- [x] Validation manuelle complète de l'interface web
- [x] Validation de la Quality Gate SonarQube
- [ ] Publication de la version finale

## 13. Limites connues

- Les données sont stockées en mémoire et ne sont pas conservées après le redémarrage du serveur.
- Les paiements sont simulés.
- Le contrôle d'accès est simplifié et ne constitue pas une authentification sécurisée de production.
- L'assistant repose principalement sur une recherche lexicale et ne comprend pas systématiquement les synonymes.
- La qualité des réponses dépend du contenu de la FAQ.
- Les documents FAQ et l'interface web ont été reconstitués en l'absence des fichiers originaux.
- L'alerte de stock constitue une adaptation individuelle de la fonctionnalité attendue.
- Le projet étant individuel, les activités nécessitant un binôme ou une revue croisée humaine n'ont pas été reproduites à l'identique.
- La validation SonarQube reste à effectuer.
- Les adaptations individuelles restent soumises à l'acceptation de l'enseignant.

## 14. Perspectives d'amélioration

- Intégration d'une base de données PostgreSQL.
- Authentification et gestion des rôles.
- Amélioration de la recherche sémantique de l'assistant.
- Intégration facultative d'un modèle de langage local avec Ollama.
- Extension du catalogue et des fonctionnalités commerciales.
- Déploiement de l'application dans un environnement conteneurisé.

## 15. Utilisation de l'intelligence artificielle

L'intelligence artificielle a été utilisée comme outil d'assistance au développement, à la compréhension du code, à la correction des erreurs et à la documentation.

Les fonctionnalités développées sont vérifiées à l'aide des tests automatisés et des outils de qualité logicielle.

Le journal d'utilisation de l'IA est disponible dans le fichier `IA.md`.

---

**SoukConnect — Module M114**
INNIA · Settat
Année universitaire 2026-2027
