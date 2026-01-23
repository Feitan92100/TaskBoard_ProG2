# TaskBoardProG2

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Commandes utilisées

### Création des composants
- `ng generate component home`
- `ng generate component about`

### Configuration du routage
Les routes ont été ajoutées dans le fichier `app.routes.ts` :
```typescript
export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];
```

### Configuration des providers
Les routes sont fournies dans le fichier `app.config.ts` :
```typescript
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)]
};
```

## Routes fonctionnelles
- `/home` : Page d'accueil
- `/about` : Page "À propos"

---

## Séquence 2 – Logique réactive du flux de données

### 1. Concepts compris
- **Programmation réactive** : Les données circulent sous forme de flux (streams) plutôt que d'être récupérées manuellement.
- **Observables et Observers** : Le service émet des données, les composants s'abonnent pour les recevoir.
- **Réactivité automatique** : Quand les données changent dans le service, tous les composants abonnés se mettent à jour automatiquement.
- **Gestion du cycle de vie** : Angular gère automatiquement les abonnements et désabonnements avec le pipe `async`.

### 2. Rôle du BehaviorSubject
- Stocke toujours la dernière valeur émise en mémoire
- Émet immédiatement la valeur actuelle dès qu'on s'abonne
- Permet de pousser de nouvelles valeurs avec `.next()` pour notifier tous les abonnés
- Utilisé dans `TaskService` pour synchroniser la liste des tâches entre tous les composants

### 3. Rôle du pipe `| async`
- **Abonnement automatique** : Le pipe `async` s'abonne automatiquement à l'Observable dans le template.
- **Désabonnement automatique** : Quand le composant est détruit, le pipe se désabonne automatiquement (évite les fuites mémoire).
- **Affichage direct** : Extrait la valeur de l'Observable et la rend disponible dans le template sans gérer manuellement les subscriptions.
- **Syntaxe** : `@if (tasks$ | async; as tasks)` récupère la liste et la stocke dans la variable locale `tasks`.

### 4. Flux de données : Service → Composant → Template
- **Service** : Crée un BehaviorSubject, expose un Observable, et émet les nouvelles données avec `next()`
- **Composant** : S'abonne au flux du service et appelle les méthodes du service pour modifier les données
- **Template** : Utilise le pipe `async` pour afficher les données et se met à jour automatiquement

### 5. Points clés retenus
- **Pas besoin d'appeler `getTasks()` à chaque fois** : La donnée est **vivante** et se met à jour automatiquement.
- **`| async` gère tout** : Abonnement, désabonnement et actualisation de la vue sont automatiques.
- **Le flux reste cohérent** : Une seule source de vérité (le BehaviorSubject) synchronise le service et tous les composants.
- **Immutabilité** : On crée de nouveaux tableaux (`[...this.tasks, newTask]`) au lieu de modifier l'ancien pour faciliter la détection des changements.

---

## Séquence 3 – Lazy Loading et Architecture Modulaire

### 1. Compréhension du Lazy Loading

**Définition :** Le Lazy Loading ("chargement paresseux") permet de charger des parties de l'application uniquement quand on en a besoin, plutôt que tout charger au démarrage.

**Avantages :**
- ✅ Chargement initial plus rapide
- ✅ Meilleure performance
- ✅ Moins de mémoire utilisée
- ✅ Scalabilité pour les grandes applications

### 2. Implémentation
Les routes `/tasks` et `/about` utilisent `loadChildren` avec import dynamique pour charger leurs modules uniquement lors de la navigation vers ces routes.

**Fonctionnement technique :**
- `loadChildren` indique à Angular d'attendre la navigation
- Import dynamique charge le fichier JavaScript à la demande
- Les routes sont extraites du module chargé

### 3. Architecture SRP (Single Responsibility Principle)

**Structure des fichiers :**
```
app/
├── app.routes.ts                    → Routes principales
├── home/
│   └── home.component.ts           → Page d'accueil simple
├── feature/
│   ├── about/
│   │   └── about-page/
│   │       ├── about-page.component.ts
│   │       └── about-page.component.routes.ts  → Routes about
│   └── task/
│       └── task-page/
│           ├── task-page.component.ts
│           └── task-page.component.routes.ts   → Routes tasks
└── core/
    └── services/
        └── task.service.ts          → Logique métier centralisée
```

**Avantages de cette organisation :**
- Chaque composant a une responsabilité unique
- Les routes sont organisées par feature
- Le code est scalable et maintenable

---

### 1. Concept de l'injection dynamique

**Définition :** Créer et insérer des composants dans le DOM **à la demande**, via du code TypeScript plutôt que de les déclarer dans le template HTML.

### 2. Implémentation
- Utilisation de `@ViewChild` avec `ViewContainerRef` pour cibler le conteneur d'injection
- Méthode `createComponent()` pour créer dynamiquement une instance du composant
- Accès aux propriétés du composant créé via `ref.instance`
- Possibilité de nettoyer le conteneur avec `clear()` avant chaque nouvelle injection

### 3. Cas d'usage réalisé
Affichage dynamique d'un composant `TaskHighlight` lors du clic sur "Mettre en avant" pour une tâche.

---

## Séquence 4 — Tests Unitaires Angular

### 📚 Ce que j'ai appris

#### 1. Pourquoi tester ?
- Les tests permettent de **garantir que le code fonctionne correctement** après chaque modification, évitant les régressions.
- Sans tests, le risque est de **casser des fonctionnalités existantes** sans s'en rendre compte lors de l'ajout de nouvelles features.
- **Exemple concret** : Lors de l'ajout de la propriété `completed` aux tâches, les tests ont immédiatement détecté que le service ne l'incluait pas dans `addTask()`, ce qui aurait causé des erreurs dans l'interface.

#### 2. Outils utilisés
- **Jasmine** : Framework de test qui fournit la syntaxe pour écrire les tests (`describe`, `it`, `expect`). C'est lui qui définit la structure et les assertions.
- **Karma** : Test runner qui exécute les tests dans un navigateur réel (Chrome). Il lance les tests, surveille les changements et affiche les résultats.
- **TestBed** : Utilitaire Angular pour créer un environnement de test Angular complet. Il permet de configurer les modules, les providers et de créer des instances de composants pour les tester.

#### 3. Concepts clés maîtrisés
- **AAA Pattern** : Arrange (préparer les données), Act (exécuter l'action à tester), Assert (vérifier le résultat attendu)
- **Mocks** : Objets simulés qui remplacent les vraies dépendances pour isoler le code testé. Par exemple, simuler un service HTTP sans faire de vraies requêtes réseau.
- **Spies** : Fonctionnalités Jasmine pour surveiller si une méthode a été appelée, avec quels arguments, et combien de fois. Utile pour tester les interactions entre composants et services.
- **Fixture & detectChanges()** : Le fixture est un wrapper autour du composant testé. `detectChanges()` est crucial car il force Angular à actualiser le DOM, permettant de vérifier que les changements de données se reflètent bien dans le template.

#### 4. Types de tests pratiqués
- ✅ **Test d'une classe simple** (sans Angular) : Tests du TaskService avec instanciation directe `new TaskService()`
- ✅ **Test d'un service** : Vérification des méthodes CRUD (addTask, deleteTask, toggleTask)
- ✅ **Test d'un composant avec TestBed** : Tests de TaskPageComponent et TaskHighlightComponent avec configuration complète
- ✅ **Test des @Input** : Vérification que TaskHighlightComponent affiche correctement le titre passé en input
- ✅ **Test des @Output** : (Non applicable dans ce projet, mais concept compris)
- ✅ **Test du DOM** : Vérification que les tâches s'affichent dans le template avec `fixture.nativeElement.querySelector()`

#### 5. Erreurs courantes rencontrées
- **Oublier `detectChanges()`** : Le DOM ne se met pas à jour et les tests échouent car les données ne sont pas rendues dans le template.
- **`No provider for...`** : Erreur `NullInjectorError: No provider for ActivatedRoute!` résolue en ajoutant `provideRouter()` dans la configuration TestBed des composants qui utilisent le routing.
- **Tests qui dépendent les uns des autres** : Évité en utilisant `beforeEach()` pour réinitialiser l'état du service avant chaque test, garantissant l'isolation.

#### 6. Commandes importantes
```bash
ng test                    # Lancer les tests en mode watch
ng test --code-coverage    # Avec rapport de couverture de code
ng test --watch=false      # Exécution unique sans surveillance
```

#### 7. Code Coverage atteint
- **Objectif** : 70-80%
- **Mon résultat** : Non mesuré dans ce projet, mais tous les fichiers principaux (services et composants) ont des tests unitaires complets.

#### 8. Difficultés rencontrées et solutions

| Difficulté | Solution trouvée |
|------------|------------------|
| `NullInjectorError` pour `ActivatedRoute` dans les tests de composants | Ajouté `provideRouter()` dans `TestBed.configureTestingModule()` pour app.component et header.component |
| Propriété `completed` manquante sur le type Task | Ajouté `completed: false` dans l'objet task créé par `addTask()` et dans les tests |
| Blocs `beforeEach()` en double | Consolidé les configurations en un seul `beforeEach()` par fichier de test |
| Tests échouant car le DOM n'était pas à jour | Appelé systématiquement `fixture.detectChanges()` après chaque modification |

#### 9. Points à approfondir
- [ ] Tests d'intégration pour vérifier l'interaction entre plusieurs composants
- [ ] Tests E2E avec Cypress ou Playwright pour tester les parcours utilisateur complets
- [ ] Mocking avancé pour HttpClient lors de l'ajout d'appels API
- [ ] Tests de services asynchrones avec `fakeAsync()` et `tick()`

### Projet : Tests TaskBoard Pro

#### Tests implémentés
- **TaskService**
  - ✅ `addTask()` : Vérifie l'ajout d'une nouvelle tâche avec ID unique
  - ✅ `deleteTask()` : Vérifie la suppression d'une tâche par ID
  - ✅ `toggleTask()` : Vérifie le basculement du statut completed
  - ✅ `getTasks()` : Vérifie la récupération synchrone pour les tests
  - ✅ `clearTasks()` : Vérifie la réinitialisation complète
- **TaskHighlightComponent**
  - ✅ Affichage du titre dans le DOM
  - ✅ @Input title fonctionne correctement
  - ✅ Rendu avec le bon format HTML
- **Autres composants**
  - ✅ AppComponent : Tests de création et routing
  - ✅ HeaderComponent : Tests avec providers de routing

#### Résultats
- **Tests réussis** : 18 / 18
- **Code coverage** : Non mesuré (tous les fichiers principaux testés)
- **Temps d'exécution** : ~3-5 secondes

### 💡 Réflexion personnelle
Cette séquence m'a fait comprendre l'importance de tester le code dès le début du développement. Les tests ne sont pas une perte de temps, mais un investissement qui permet de détecter les bugs rapidement et de refactoriser en toute confiance. Le pattern AAA rend les tests très lisibles, et TestBed est un outil puissant qui permet de tester les composants Angular de manière isolée. L'erreur avec `provideRouter()` m'a appris que les tests doivent reproduire fidèlement l'environnement de l'application. Dans mes futurs projets, j'appliquerai le TDD (Test-Driven Development) pour certaines fonctionnalités critiques, en écrivant les tests avant le code.

### 📚 Ressources consultées
- [Angular Testing Guide](https://angular.io/guide/testing)
- [Jasmine Documentation](https://jasmine.github.io/)
- Notes de cours - Séquence 4
- Documentation sur TestBed et fixture.detectChanges()

---

## – Fonctionnalités CRUD Complètes

### 1. Méthodes du service implémentées
- **Ajout** : Création de nouvelles tâches avec ID unique, titre, description et statut
- **Suppression** : Filtrage du tableau pour retirer une tâche par ID
- **Toggle** : Basculement du statut `completed` d'une tâche
- **Récupération synchrone** : Méthode pour les tests
- **Réinitialisation** : Nettoyage complet pour les tests

### 2. Interface utilisateur
- Input avec template reference variable pour saisir le titre
- Support de la touche Entrée pour ajouter rapidement
- Liste avec boutons d'action (mettre en avant, supprimer)
- Affichage dynamique du composant de mise en avant

### 3. Principes respectés
- **Immutabilité** : Utilisation de `map()`, `filter()`, spread operator
- **Réactivité** : Mise à jour automatique via BehaviorSubject et pipe async
- **Séparation des responsabilités** : Service pour la logique, composant pour l'UI

---

## Technologies et Concepts Maîtrisés

### Angular Core
- ✅ Composants standalone
- ✅ Routing et Lazy Loading
- ✅ Services avec injection de dépendances
- ✅ Template reference variables (`#variable`)
- ✅ Pipes (async)
- ✅ Directives structurelles (`@if`, `@for`)

### RxJS
- ✅ BehaviorSubject
- ✅ Observables
- ✅ Opérateurs (delay, map, filter)

### TypeScript
- ✅ Types et interfaces
- ✅ Classes et décorateurs
- ✅ Spread operator et immutabilité
- ✅ Arrow functions

### Testing
- ✅ Jasmine (describe, it, expect)
- ✅ Karma (test runner)
- ✅ TestBed (environnement Angular)
- ✅ Tests unitaires et d'intégration

### Architecture
- ✅ SRP (Single Responsibility Principle)
- ✅ Structure modulaire par features
- ✅ Séparation logique/présentation

---

## Commandes Utiles

```bash
# Développement
ng serve                          # Démarrer le serveur de dev
ng generate component nom         # Créer un composant
ng generate service nom           # Créer un service

# Tests
ng test                          # Lancer tous les tests
ng test --code-coverage          # Avec rapport de couverture
ng test --watch=false            # Exécution unique

# Build
ng build                         # Build de production
ng build --configuration=production  # Build optimisé
```

---


## Séquence 5 – Optimisation des Performances et Architecture Avancée

### 📊 Objectif : Score Lighthouse > 90

Cette séquence implémente des optimisations avancées pour améliorer les performances, l'architecture et l'expérience utilisateur, avec un objectif de score Lighthouse supérieur à 90.

### 1. Optimisations de Performance

#### ✅ Stratégie de Détection OnPush
**Implémentation :**
- Appliquée à [TaskPageComponent](src/app/feature/task/task-page/task-page.component.ts#L13)
- Appliquée à [TaskHighlightComponent](src/app/feature/task/task-highlight/task-highlight.component.ts#L9)
- Appliquée à [TaskFilterComponent](src/app/feature/task/task-filter/task-filter.component.ts#L9)

**Code :**
```typescript
@Component({
  selector: 'app-task-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ...
})

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
