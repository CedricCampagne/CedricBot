<script>
  import svelteLogo from './assets/svelte.svg'
  import viteLogo from '/vite.svg'
  import Counter from './lib/Counter.svelte'
</script>

<main>
  <div class="main__container">
    <section class="conversation__history">
      <h2 class="conversation__title"  >Conversations</h2>
      <ul>
        <li>conversation 1 <button>X</button></li>
        <li>conversation 2 <button>X</button></li>
        <li>conversation 3 <button>X</button></li>
        <li>conversation 4 <button>X</button></li>
      </ul>
      <div class="conversation__input">
        <input type="text" id="conversation__title" placeholder="Nouveau titre de conversation">
        <button type="button">Créer</button>
      </div>
    </section>

    <section class="conversation__content">
        <div class="question__container">
          <input type="text" id="user__question">
          <button type="button">Poser la question</button>
        </div>

        <div class="question__last">
          <p>
            Contenu de la question
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facilis,
          </p>
        </div>

        <div class="answer">
          <p>
            Contenu de la reponse
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Maiores facere eos nulla. Quis sunt reprehenderit nam maiores eligendi neque quam accusantium dolore,
            rem pariatur sint a ut vel porro tenetur.
          </p>
        </div>
      </section>
  </div>


</main>

<style>
  .main__container{
    display: flex;
    padding: 2rem;
  }

  h2{
    font-size: 1.5rem;
    font-weight: bold;
  }

  .conversation__history{
    background-color: rgb(59, 55, 55);
    color: #fff;
    width: 10%;
    height: 90vh;
    padding: 1rem;
    display: flex;
    flex-direction: column;
  }

  .conversation__title{
    margin-bottom: 1rem;
  }

  li{
    margin: 0.5rem;
  }
  .conversation__input{
    margin-top: auto;
    display: flex;
    flex-direction: column;
    padding: 0.5rem;
  }

  #conversation__title{
    margin-bottom: 0.5rem;
  }

  /* section de droite contenu des conversation*/
  .conversation__content{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem;
    background-color: rgb(250, 248, 248)
  }

  .question__container{
    padding: 1rem;
  }

  .question__last{
    width: 20%;
    margin-top: 2rem;
    margin-bottom: 2rem ;
    margin-left: auto;
    padding: 1rem;
    background-color: #fff;
    border-radius: 10px;
  }

  .answer{
    background-color: rgb(231, 222, 222);
    padding: 1rem;
    margin-right: auto;
    width: 60%;
    border-radius: 10px;
  }
</style>
