---
name: refacto-solid
description: Refactorise du code orienté objet selon les notions des cours POO, SOLID et design patterns (SRP, OCP, LSP, ISP, DIP, composition, polymorphisme ; Singleton, Factory, Adapter, Decorator, Observer, Strategy), sans changer son comportement. À utiliser dès que l'utilisateur demande de refactoriser, nettoyer, découper ou restructurer une classe ou un kata, de retirer des if/switch imbriqués, d'appliquer SOLID ou un design pattern, ou de préparer un code à recevoir une nouvelle fonctionnalité, même s'il ne cite pas SOLID. Ne pas utiliser pour corriger un bug, ajouter seulement une fonctionnalité ou seulement expliquer une notion.
---

# Refacto SOLID

Améliorer la structure d'un code **sans changer ce qu'il fait**. Un refacto réussi est plus simple à lire et à étendre ; s'il a seulement plus de fichiers, il est raté.

Si le fichier `references/cours.md` existe, le lire avant l'étape 3. Ce résumé du cours est un fichier local, non publié dans le repo : sans lui, les règles ci-dessous suffisent. Il donne les règles de choix (interface ou classe abstraite, héritage ou composition), les cas où utiliser ou éviter chaque design pattern et les limites de SOLID.

## 1. Comprendre

- Lire l'énoncé ou le README, le code à refactoriser, ses tests et **tous les endroits qui l'utilisent**.
- Relever ce qui ne doit pas changer : classes interdites de modification, noms et signatures publics, messages d'erreur, format des sorties.
- Trouver comment lancer les tests et la vérification des types, puis les lancer une première fois. Noter les échecs déjà présents pour ne pas les confondre avec les siens.
- Distinguer deux sortes de tests : ceux qui décrivent le comportement actuel (à garder verts) et ceux qui décrivent l'objectif, rouges exprès dans certains katas (à faire passer au vert sans les modifier).
- Regarder `git status`, si le projet utilise git. Les modifications en cours appartiennent à l'utilisateur : ne pas les écraser.
- Reprendre le style du projet : langue des commentaires, nommage, découpage des fichiers.

**Ordre de priorité en cas de conflit :** la demande de l'utilisateur, puis l'énoncé et les tests fournis, puis ce skill. Si l'énoncé impose de supprimer une méthode publique ou cite une interface que rien n'utilise encore, le suivre sans s'arrêter et le signaler dans le compte rendu.

## 2. Protéger le comportement

Sans tests, rien ne dit si le refacto a cassé quelque chose. Ils viennent donc avant.

- Si le comportement n'est pas couvert, écrire des tests qui décrivent ce que le code fait **aujourd'hui**, y compris ce qui paraît bizarre.
- Tester chaque branche et les deux côtés de chaque limite (`< 11` : tester 10 et 11), les valeurs minimales et maximales, et le cas par défaut.
- Vérifier que ces tests servent : dans une copie temporaire, changer une limite ou un calcul et constater qu'un test échoue.
- Garder une copie temporaire et complète du projet de départ, dépendances comprises, hors du projet. Elle sert aux essais ci-dessus et à l'étape 5.

Ne pas écrire de test pour une méthode que le refacto doit supprimer, comme un `fly()` qui lève « non supporté » : sa disparition est le but.

Si un comportement ressemble à un bug, le conserver et le signaler. Le corriger en même temps empêcherait de savoir d'où vient une différence.

## 3. Choisir la conception

Partir des problèmes réellement présents, jamais d'un pattern qu'on voudrait placer.

| Problème constaté dans le code | Principe | Solution habituelle |
|---|---|---|
| Une classe calcule, enregistre et affiche | SRP | Une classe par responsabilité : service, repository, formatter |
| `if`/`switch` sur un type, à modifier à chaque ajout | OCP | **Strategy** : une interface, une classe par comportement, un registre qui choisit |
| Plusieurs classes suivent les mêmes étapes, une seule diffère | DRY | **Template Method** : classe abstraite avec l'étape variable en `abstract` |
| Des classes identiques à une valeur près | DRY | Une seule classe, avec la valeur en paramètre du constructeur |
| Une méthode héritée lève « non supporté » ou ne veut rien dire | LSP | Sortir la capacité dans une interface que seules les classes concernées implémentent |
| Des méthodes d'interface vides ou inutiles | ISP | Plusieurs petites interfaces |
| La logique métier crée elle-même un envoi d'email, un accès à une base ou à un fichier | DIP | Interface reçue par le constructeur |
| Une classe externe ou ancienne dont l'interface ne correspond pas à celle attendue | OCP, DIP | **Adapter** derrière une interface du projet |
| Les mêmes `new` de classes concrètes répétés, ou choisis par des conditions, dans le code client | OCP, DIP | **Factory** : un seul endroit crée l'objet et renvoie l'interface |
| Des options qui se combinent et ont chacune leur propre comportement | OCP | **Decorator** : une classe par option, qui enveloppe un objet de même interface |
| Une classe appelle elle-même tous ceux qui doivent réagir à un changement | OCP, SRP | **Observer** : les intéressés s'abonnent, la classe ne connaît que leur interface |
| Des `if` pour « ne rien faire » | OCP | **Null Object** : une implémentation neutre (vide, ou qui renvoie l'entrée telle quelle), si c'est bien le comportement voulu |
| Des nombres ou textes sans nom | Lisibilité | Constantes nommées |
| Des attributs modifiables par tous | Encapsulation | Attributs privés et méthodes qui vérifient |

Strategy, Factory, Adapter, Decorator, Observer et Singleton sont dans le cours. Template Method et Null Object n'y sont pas : ne les utiliser que s'ils simplifient vraiment, et dire dans le compte rendu qu'ils sont hors cours.

**Distinguer les patterns proches :**

- **Strategy ou Factory ?** Strategy fait varier un comportement, Factory cache la création. Le registre qui associe un type à une stratégie joue un rôle de Factory ; s'il renvoie des objets déjà créés, le dire.
- **Strategy ou Decorator ?** Un seul comportement choisi parmi plusieurs : Strategy. Plusieurs options qui s'ajoutent : Decorator.
- **Decorator ou simple liste ?** Si les options ne diffèrent que par des valeurs (un nom, un prix), une liste de données suffit. Decorator se justifie quand chaque option a son propre comportement.
- **Observer : que sortir de la classe ?** Les réactions extérieures (email, ticket, statistiques), pas la mise à jour de son propre état : un observateur ne doit pas modifier l'objet qu'il observe.
- **Singleton : ne pas en introduire pendant un refacto**, car il crée un état global et complique les tests. Créer l'objet une fois au démarrage et le passer au constructeur suffit. Si un Singleton existe déjà, le garder sauf s'il cause un problème réel.

Avant d'ajouter une classe ou une interface, répondre à : **quel changement précis devient plus facile ?** Sans réponse concrète, ne pas l'ajouter.

- Une interface avec une seule implémentation ne se justifie que pour isoler un effet extérieur ou remplacer la dépendance dans un test.
- Lire la date ou écrire dans la console n'impose pas une interface : l'ajouter seulement si un remplacement est prévu ou si les tests en ont besoin.
- Regrouper deux classes presque identiques si leurs différences s'expriment par des paramètres simples. S'il faut des conditions pour les distinguer, garder deux classes.
- Suivre l'organisation du projet pour les fichiers. Sans habitude visible, un fichier par classe, sauf pour une famille de très petites classes.
- Préférer la composition. Réserver l'héritage à une vraie relation « est-un » avec du code commun, sur un seul niveau.
- Le registre du Strategy est le seul endroit qui connaît toutes les classes concrètes. Y ajouter une ligne par type est normal, et le cas par défaut y est explicite.
- Un script court ou un code jetable n'a pas besoin de tout cela. Proposer alors de simples fonctions bien nommées, ou de ne rien changer.

Annoncer la conception retenue en quelques lignes, puis continuer. S'arrêter pour demander seulement si le refacto oblige à casser une signature publique sans que l'énoncé ou les tests l'imposent.

## 4. Refactoriser par petites étapes

1. Créer l'abstraction.
2. Déplacer **un seul** comportement, puis lancer les tests.
3. Recommencer pour chacun des autres.
4. Supprimer l'ancien code quand plus rien ne l'utilise.

Si un test échoue, revenir à l'étape précédente et corriger le code. Ne pas adapter un test ni régénérer un snapshot pour le faire passer : c'est la référence. Seule exception : si une méthode est remplacée par une autre, adapter la façon de l'appeler, en gardant **les mêmes résultats attendus**, et le signaler.

Garder les signatures publiques. Pour injecter une dépendance dans une classe déjà utilisée, un paramètre ajouté à la fin avec une valeur par défaut évite de casser les appels existants. La classe garde alors un lien avec l'implémentation par défaut : si l'énoncé demande de le retirer, rendre le paramètre obligatoire. Pour une liste d'abonnés, préférer une méthode `subscribe()` : une liste reçue en paramètre remplacerait sans prévenir les abonnés par défaut.

Ne pas ajouter de fonctionnalité pendant le refacto, même prévue par l'énoncé. Un point d'extension est permis si l'énoncé annonce ce besoin, avec un test qui le couvre. La proposer ensuite : si elle tient en une petite classe ou une ligne de registre, la conception est bonne.

## 5. Vérifier

- Tous les tests et la vérification des types, comparés à l'état de départ.
- Si la logique s'y prête (calculs, règles), comparer l'ancien et le nouveau code sur une large plage de valeurs, puis supprimer ce script temporaire. Le lancer depuis la copie de l'étape 2, pour ne rien laisser chez l'utilisateur.
- Relire le résultat avec ces questions :
  - **SRP** : chaque classe se décrit-elle en une phrase sans « et » ? Si l'énoncé impose une classe trop large, la garder et le signaler.
  - **OCP** : que faut-il modifier pour ajouter un type ?
  - **LSP** : chaque implémentation peut-elle remplacer une autre sans erreur ni cas particulier ?
  - **ISP** : reste-t-il des méthodes inutiles pour ceux qui les reçoivent ?
  - **DIP** : la logique métier crée-t-elle encore ses dépendances extérieures ?
  - **Simplicité** : peut-on supprimer une classe sans rien perdre ? Si oui, la supprimer.

Ne pas commiter sans demande de l'utilisateur.

## 6. Rendre compte

Répondre dans la langue de l'utilisateur, avec des mots simples, car il doit pouvoir expliquer ce code :

1. le résultat des tests et ce qui a été comparé ;
2. le rôle de chaque nouveau fichier, en une ligne ;
3. les principes et patterns appliqués, chacun relié à un endroit précis du code ;
4. ce qui a été volontairement laissé de côté, et pourquoi ;
5. les bizarreries conservées et la suite possible.

Ne citer que les principes qui ont vraiment servi.
