# CARNET DE BORD

## Jour 1

### Etape 1 : Cahier des charges

- _Fait_ : Lecture et compréhension du chaier des charges :
  Cela a permis d'avoir une vue d'ensemble de ce que doit faire l'application et des différents moyens d'y parvenir
  Je suis revenue plusieurs fois dessus au fur et a mésure de la journée car je n'ai probableent pas pris assez de temps
  pour le faire avant de vraiment me lancer dans le projet

- _A refaire_ : prendre plus de temps a bien lire et comprendre les détails du cahier des charges
- _Difficultés_ : Pas de difficultés rencontrées

### Etape 2 : Création du wireframe

- _Fait_ : Réalisation de la maquette de la page et des interactions prevués pour l'application  
    Utilisation (basique) de Figma pour placer les elements sur la page en prévision de la réalisation HTML/CSS  
    Mise a disposition [Lien vers la maquette](maquette-O'chat.png)  
- _A refaire_ : Prendre plus de temps a peaufiner  pour avoir encore plus d'élements a disposition lors de la mise en forme HTML/CSS  
- _Difficultés_ : Peu de pratique sur Figma du coup j'ai pris du tmeps a "découvrir" l'outils en plus.  

### Etape 3 : Mettre en place le projet svelte

- _Fait_ :  Lecture documentation pour mise en place d'un nouveau projet svelte avec Vite  
  Utilisation depuis le terminal (depuis l'emplacement du dossier cloner) des commandes suivantes

  - ```npm create vite@latest . -- --template svelte```
  
  - ```npm install```
  
  - ```npm run dev``` pour pouvoir afficher le rendu depuis le localhosth
  
- _A refaire_ : RAS
- _Difficultés_ : Pas de difficultés rencontrées les commandes ne sont pas encore connues sur le bout des doigts besoin de la doc

### Etape 4 : Intégrer l'UI

- _Fait_ : Mise en place de la structure HTML et CSS dans la fichier ```App.svelte``` pour avoir une mise en page conforme aux attentes.  
  Puis utilisation de composants et importés avec pour le moments des données rentrées en dur afin de mettre en place tous les élements

```html
<main>
  <div class="main__container">
    ```svelte
    <ConversationHistory></ConversationHistory>
    <ConversationContent></ConversationContent>
    ```
  </div>
</main>
```

Puis mise en place de qq ```@media``` queries pour le coté responsive de l'application

- _A refaire_ : Prendre plus de temps pour peaufiner l'affichage selon les différents viewport.  
  Envie de voir plus de chose sur les API et les notions de la saison 6 que du CSS mais je repasserais plus de temps sur le coté design.  
- _Difficultés_ : S'approcher au mieux de l'exemple de résultat sans y passer trop de temps afin de voir un peu du J2 avec le lien avec API de Mistral.  

### Autres choses vues

Je n'ai pas forcement pris le tmeps de faire des commit des push réguliers
J'ai pris un peu de temps pour avancer sur le Jour 2 afin de découvrir de nouvelles choses.  
