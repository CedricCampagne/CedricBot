<script>

</script>

<section class="conversation__content">
    <div class="question__container">
        <input type="text" id="user__question">
          <button type="button">Poser la question</button>
        </div>

        <div class="question">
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


<style>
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

  .question{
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
    width: 80%;
    border-radius: 10px;
  }

  input[type="text"]{
    outline: none;
  }
  
  @media (max-width: 1120px) {
  :global(.conversation__content) {
  display: flex;
  flex-direction: column;
  align-items: stretch; /* permet aux enfants de prendre toute la largeur */
}

  .question,
  .answer {
    width: 80%;
    margin: 1rem; /* pas besoin de margin: auto */
  }
}

@media (max-width: 615px){
    .question__container{
        display: flex;
        flex-direction: column;
    }
}
</style>