<script>
  // import myKey from './App.svelte';
    let userQuestion = $state("");
    let answer = $state("j'attends votre première question !!!");
    let questionAsk = $state("Posez votre première question !!! ");
    let myKey = localStorage.getItem("apiKeys");
    //let myKey = "test";

     let error = null;
     let loading = false;

    async function sendToMistral(){
        if(!userQuestion){
            console.log("chaine vide ou falsy");
            return;
        }

        try{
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

          if(!response.ok){
          throw new Error(`Erreur serveur : ${response.status}`);

        }

          const data = await response.json();
                  answer = data.choices[0].message.content;
                  questionAsk = userQuestion;
                  userQuestion = "";

        } catch (err){
          error =err.message;
          console.log(err);
        }
                      
        
    }

</script>

<section class="conversation__content">
    <div class="question__container">
        <input type="text" id="user__question" bind:value={userQuestion}>
        <button type="button" onclick={sendToMistral}>Poser la question</button>
    </div>

        <div class="question">
          <p>
            {questionAsk}
            <!-- Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum,
            reiciendis! Facere libero provident, mollitia dolorum assumenda ab adipisci ipsum excepturi quae voluptas minus, nulla iure? 
            Quidem sequi exercitationem doloremque illo. -->
          </p>
        </div>

        <div class="answer">
          <p>
            {answer}
          </p>
        </div>
        
</section>


<style>
    .conversation__content{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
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

@media (max-width: 640px){
    .question__container{
        display: flex;
        flex-direction: column;
    }

    input[type="text"]{
    margin-bottom: 0.2rem;
  }

}
</style>