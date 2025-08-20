# CARNET DE BORD

## Jour 1

### Etape 1 : Cahier des charges

- _Fait_ : Lecture et compréhension du cahier des charges :
Cela a permis d'avoir une vue d'ensemble de ce que doit faire l'application et des différents moyens d'y parvenir
Je suis revenu plusieurs fois dessus au fur et à mesure de la journée car je n'ai probablement pas pris assez de temps
pour le faire avant de vraiment me lancer dans le projet

- _A refaire_ : prendre plus de temps pour bien lire et comprendre les détails du cahier des charges
- _Difficultés_ : Pas de difficultés rencontrées

### Etape 2 : Création du wireframe

- _Fait_ : Réalisation de la maquette de la page et des interactions prévues pour l'application  
    Utilisation (basique) de Figma pour placer les éléments sur la page en prévision de la réalisation HTML/CSS  
    Mise à disposition [Lien vers la maquette](maquette-O'chat.png)  
- _A refaire_ : Prendre plus de temps pour peaufiner  pour avoir encore plus d'éléments a disposition lors de la mise en forme HTML/CSS  
- _Difficultés_ : Peu de pratique sur Figma du coup j'ai pris du temps a "découvrir" l'outil en plus.  

### Etape 3 : Mettre en place le projet svelte

- _Fait_ :  Lecture documentation pour mise en place d'un nouveau projet svelte avec Vite  
  Utilisation depuis le terminal (depuis l'emplacement du dossier cloné) des commandes suivantes

  - ```npm create vite@latest . -- --template svelte```
  
  - ```npm install```
  
  - ```npm run dev``` pour pouvoir afficher le rendu depuis le localhost
  
- _A refaire_ : RAS
- _Difficultés_ : Pas de difficultés rencontrées les commandes ne sont pas encore connues sur le bout des doigts j'ai eu besoin de la doc
pour la première

### Etape 4 : Intégrer l'UI

- _Fait_ : Mise en place de la structure HTML et CSS dans la fichier ```App.svelte``` pour avoir une mise en page conforme aux attentes.  
  Puis utilisation de composants importés avec pour le moment des données rentrées en dur afin de mettre en place tous les éléments

```html
<main>
  <div class="main__container">
    <ConversationHistory></ConversationHistory>
    <ConversationContent></ConversationContent>
  </div>
</main>
```

Puis mise en place de qq ```@media``` queries pour le coté responsive de l'application

- _A refaire_ : Prendre plus de temps pour peaufiner l'affichage selon les différents viewports.  
  Envie de voir plus de chose sur les API et les notions de la saison 6 que du CSS mais je repasserais plus de temps sur le coté design.  
- _Difficultés_ : S'approcher au mieux de l'exemple de résultat sans y passer trop de temps afin de voir un peu du J2 avec le lien avec API de Mistral.  

### Autres choses vues

Je n'ai pas forcément pris le temps de faire des commits et des push réguliers
J'ai pris un peu de temps pour avancer sur le Jour 2 afin de découvrir de nouvelles choses.  

## Jour 2

### Etape 1 : Intégrer l'UI

- _Fait_ : petites modifications faites au fur et a mesure pour optimiser l'interface en fonction de l'avancement du projet.
- _A refaire_ : Prendre un peu de temps pour revoir le design si l'avancement fonctionnel ok.
- _Difficultés_ : Pas de difficultés majeures rencontrées.

### Etape 2 : Lier l'application à Mistral AI

- _Fait_ : L'utilisateur peut saisir une question envoyée via une requête a AI Mistral via input et bouton.  
  il reçoit une réponse traitée pour en afficher le contenu dans la partie de l'interface prévue a cet effet.  

  ```js
  const response = await fetch("https://api.mistral.ai/v1/chat/completions",{
          method: "POST",
          headers: {
              "Authorization": `Bearer ${myKey}`,
              "Content-Type": "application/json"
          },
          body: JSON.stringify({
              model: "mistral-large-latest",
              messages: [
                          { role: "user", content: userQuestion }
              ],
              temperature: 0.7
          })
      });
    ```

Enregistrement de la clé dans le local storage et récupération dynamique de celle ci elle n'apparaît pas _en dur_ dans le code

```js
const savedKey = localStorage.getItem("apiKeys");
export let myKey = writable(savedKey) ;
```

- _A refaire_ : Mieux détailer les étapes a faire avant de me lancer dans le code afin de gagner du temps et ne pas revenir sur le déroulement logique
- _Difficultés_ : Mise en place du bloc gestion erreur et le bloc ```try{} catch{}``` requête et traitement de la reponse rapidement mis en place sans
la gestion erreur.  
Mise en place de la relation entre les variables utilisées dans différents composants. Lecture de la doc svelte et mise en place fichier ```store.js```
pour affectation et utilisation de la cle API Mistral.

### Etape 3 : Affichage des messages différencié

- _Fait_ : Lors de la mise en page ```HTML/CCS```

- _A refaire_ : Revoir la mise en page dynamique pour mettre a chaque reponse la bulle question et reponse.
Pour le moment une seule bulle question en haut a droite et les réponses se mettent en dessous a la suite.
- _Difficultés_ : Pas de difficultés techniques majeures rencontrées

### Etape 4 : "Sécurise" ton token Mistral

- _Fait_ : Création d'un composant ```Token.svelte``` avec un formulaire pour renseigner une clé API Mistral
s'il n'y en a pas dans le ```LocalStorage```.Si pas de clé enregistrée on reste sur ce composant, sinon on affiche la page principale
de l'application avec les conversations, questions et réponses.

```html
<main>
  <div class="main__container">    
     {#if !$myKey }
      <Token></Token>
      {:else}
      <ConversationHistory></ConversationHistory>
      <ConversationContent></ConversationContent>
    {/if}
  </div>
</main>
```

- _A refaire_ : Mieux détailer les étapes à faire avant de me lancer dans le code afin de gagner du temps et avoir moins de problème de logique
Pour le moment une seul bulle question en haut a droite et les reponses se mettent en dessous a la suite.
- _Difficultés_ : Manipulations dynamiques des variables entre les différents composants

### Bonus : Conversion Markdown pour affichage des reponses

- _Fait_ : Installation package npm ```svelte-exmarkdown``` pour formater la reponse avant affichage de celle ci dans le HTML.
Lecture doc du package pour installation ```npm i svelte-exmarkdown``` et utilisation

```js
{#each answer as newp }
      <div class="answer">
        <p>{newp}</p>
        <p><Markdown md={newp} /></p>
      </div>
    {/each}
```

- _A refaire_ : Je n'ai pas encore pris le fichier CSS
- _Difficultés_ : Pas de difficultés techniques majeures rencontrées

## Jour 3

### Etape 1 : Mettre en place un backend Pocketbase

- _Fait_ : Création de Pocketbase au projet O'chat ```npm install pocketbase```
  Création d'une collection _messages_ selon le modele fournie dans l'enoncé
- _A refaire_ : Penser à définir dès le départ les ```API Rules``` de la collection pour permettre toutes les opérations nécessaires
- _Difficultés_ : RAS relecture des notes de la SA06 pour les commandes à exécuter  
ex : ```./pocketbase serve``` et l'adresse de l'API ```http://127.0.0.1:8090/_/```

### Etape 2 : Mettre en place les requêtes d'enregistrement

- _Fait_ : Création de deux fonctions pour enregistrer dans la collection les messages correspondants à la question de l'utilisateur et la réponse de Mistral
- _A refaire_ : Factoriser mes deux fonctions (seule le ```is_ai_response :false ou true```diffère) pour enregistrer le message question/réponse.
- _Difficultés_ : Découverte des syntaxes liées a Svelte, comme ```let add = get(messagesToAdd);``` pour accéder ou modifier les données :

 ```js
  messagesToAdd.set({
    ...add, content: newAnswer,
    is_ai_response: true,
    time: createTimestamp()
  });
  ```

### Etape 3 : Différencier les messages IA et humain

- _Fait_ : Utilisation de deux fonctions pour enregistrer les messages dans Pocketbase en passant la valeur appropriée de ```is_ai_response```
- _A refaire_ : Modifier les deux fonctions pour factoriser le code en passant des paramètres, afin d’éviter d’avoir deux fonctions quasiment identiques
- _Difficultés_ : Adapter le code déjà existant et fonctionnel, qui ne prenait pas en compte la relation avec Pocketbase  
Je pense ne pas avoir pris suffisamment de temps en amont pour bien définir les étapes à mettre en place

## Jour 4

### Etape 1 :  Mettre en place un système de conversations

- _Fait_ :
- _A refaire_ :
- _Difficultés_ :

### Etape 2 :  Mettre en place une sidebar pour gérer les conversations

- _Fait_ :
- _A refaire_ :
- _Difficultés_ :

### Etape 3 :  On fait fonctionner tout ça

- _Fait_ :
- _A refaire_ :
- _Difficultés_ :

### Bonus
