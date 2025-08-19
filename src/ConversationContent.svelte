<script>
  import { get } from "svelte/store";
  import { messagesToAdd, myKey } from "../store";
  import {messages} from "../store";
  import Markdown from 'svelte-exmarkdown';

  // async function getFromPb(){
  //   const pbGet = await fetch('http://127.0.0.1:8090/api/collections/messages/records');
  //   const pbGetData = await pbGet.json();
  //   console.log(pbGetData.items);
  //   messages.set(pbGetData.items);
  //   console.log($messages);
  // }
  // getFromPb();

  async function postPb() {
    const message = get(messagesToAdd);
    try{
      const pbPost = await fetch('http://127.0.0.1:8090/api/collections/messages/records',{
      method:"POST",
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(message)
    });

    if(!pbPost.ok){
      throw new Error(`Erreur PB : ${pbPost.status}`);
    }
    const result = await pbPost.json();
    console.log(`Message ajouté : ${result.content}`);

    }catch(error){
      console.log(`Erreru lors de l'envoi du message : ${error}`);
    }
  }
  // postPb();
  
  let userQuestion = $state("");
  //let answer = $state("j'attends votre première question !!!");
  let answer = $state(["j'attends votre première question !!!"]);
  let newAnswer = "";
  let questionAsk = $state("Posez votre première question !!! ");
  let error = null;
  let loading = false;

    async function sendToMistral(){
      if(!userQuestion){
        console.log("chaine vide ou falsy");
        alert("Merci de poser votre question");
        return;
      }

      try{
        const response = await fetch("https://api.mistral.ai/v1/chat/completions",{
          method: "POST",
          headers: {
              "Authorization": `Bearer ${$myKey}`,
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
        newAnswer = data.choices[0].message.content;
        answer.push(newAnswer);
        questionAsk = userQuestion;
        userQuestion = "";

        } catch (err){
          error =err.message;
          alert(`l'application a rentré un probleme : ${error}`);
          console.log(err);
        }
    }
</script>

<section class="conversation__content markdown-body">
    <div class="question__container">
      <input type="text" id="user__question" bind:value={userQuestion}>
      <button type="button" onclick={sendToMistral}>Poser la question</button>
      
    </div>
      
    <div class="question">
      <p>
        
        {questionAsk}
      </p>
    </div>
        

    {#each answer as newp }
      <div class="answer ">
        <!-- <p>{newp}</p>     -->
         <p><Markdown md={newp} /></p>
      </div>
    {/each}
        
</section>


<style>
    .conversation__content{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 90vh;
    padding: 1rem;
    background-color: rgb(250, 248, 248);
    overflow-y: scroll;
    position: relative;
  }

  .question__container{
    padding: 1rem;
    
  }

  .question{
    width: 30%;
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
    margin-left: auto;
    margin-bottom: 2rem;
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