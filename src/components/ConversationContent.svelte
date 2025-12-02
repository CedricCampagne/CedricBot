<script>
  import { derived, get } from "svelte/store";
  import { messagesToAdd, myKey,getMsg } from "../stores/store.js";
  import {message, idClick, idTitle, showMenu} from "../stores/store.js";
  import Markdown from 'svelte-exmarkdown';
  import { onMount } from "svelte";
  

   function createTimestamp() {
     // Utilisation de Date.now() qui retourne un nombre (millisecondes depuis 1970)
     return Date.now();
   }
  
  onMount(async ()=>{
    await getMsg();
  });

  idClick.subscribe((value) => {
  if (value) {
     getMsg();
  }
});

  let answer = $state([]);
  let newAnswer = "";
  let questionAsk = $state("Merci de poser une question");
  let error = null;
  let loading = false;

  let userQuestion = $state("");

  async function postQuestion() {
  let add = get(messagesToAdd);
  messagesToAdd.set({
    ...add, content: userQuestion,
    is_ai_response: false,
    time: createTimestamp(),
    field : $idClick
  });

  add = get(messagesToAdd);
  console.log(add);
    try{
      const pbPost = await fetch('http://127.0.0.1:8090/api/collections/messages/records',{
      method:"POST",
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(add)
    });

    if(!pbPost.ok){
      throw new Error(`Erreur PB : ${pbPost.status}`);
    }
    const result = await pbPost.json();
  //  console.log(`Message ajouté : ${result.content}`);

    }catch(error){
      console.log(`Erreur lors de l'envoi du message : ${error}`);
    }
  }
  async function postResponse() {
  let add = get(messagesToAdd);
  messagesToAdd.set({
    ...add, content: newAnswer,
    is_ai_response: true,
    time: createTimestamp(),
    field :$idClick
  });

  add = get(messagesToAdd);


     try{
       const pbPost = await fetch('http://127.0.0.1:8090/api/collections/messages/records',{
       method:"POST",
       headers:{
         'Content-Type': 'application/json'
       },
       body: JSON.stringify(add)
     });

     if(!pbPost.ok){
       throw new Error(`Erreur PB : ${pbPost.status}`);
     }
     const result = await pbPost.json();
     console.log(`Message ajouté : ${result.content}`);

     }catch(error){
       console.log(`Erreur lors de l'envoi du message : ${error}`);
     }
    
  }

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
            model: "mistral-small-latest",
            messages: [
                        { role: "user", content: userQuestion }
            ],
            temperature: 0.7
        })
    });
    console.log(response);
    if(!response.ok){
    throw new Error(`Erreur serveur : ${response.status}`);
    }

    const data = await response.json();
    newAnswer = data.choices[0].message.content;
    answer.push(newAnswer);
    questionAsk = userQuestion;
    await postQuestion();
    await postResponse();
    await getMsg();
    userQuestion = "";
    } catch (err){
      error =err.message;
      alert(`l'application a rentré un probleme : ${error}`);
      console.log(err);
    }
  }

  function toggleMenu(){
    showMenu.update(e =>{
      console.log(`showMenu avant toggle: ${e}`);
      const next = !e;
      console.log(`showMenu apres toggle: ${next}`);
      return next;
    });
  }
</script>

<section class="conversation__content markdown-body">
  <div class="toggle">
    <button type="button" id="convToggle" onclick={toggleMenu}>
      {#if $showMenu}
        ✖️
      {:else}
        ☰
      {/if}
      </button>
    <span>Conversation en cours : {$idTitle}</span>
  </div>
  <div class="conversation__container">
    {#if !$idClick}
  <p>Merci de choisir ou créer une conversation</p>

{:else if $message.length === 0}
  <p>Posez votre première question</p>

{:else}
  {#each $message as e (e.id)}
    {#if !e.is_ai_response}
      <div class="question">
        <p><Markdown md={e.content} /></p>
      </div>
    {:else}
      <div class="answer">
        <p><Markdown md={e.content} /></p>
      </div>
    {/if}
  {/each}
{/if}


  </div>

  <div class="question__container">
    <input type="text" id="user__question" onkeydown={(e) => e.key === "Enter" && sendToMistral()} placeholder="Tapez votre message..." bind:value={userQuestion}>
    <button type="submit" id="question__post" onclick={sendToMistral}>Poser la question</button>
  </div>

</section>

<style>


  .conversation__content{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 90vh;
    background-color: var(--messages-container);
    color: #fff;
    position: relative;
  }

  .conversation__container{
    padding: 1rem;
    margin-top: 5rem;
    overflow-y: scroll;
    width: 100%;
    height: 90vh;
    border: 1px solid var(--border-color);
  }

  .conversation__container > p{
    margin-top: 5rem;
    text-align: center;
  }

  .question{
    width: 30%;
    margin-bottom: 2rem ;
    margin-top: 2rem ;
    margin-left: auto;
    padding: 1rem;
    background-color: var(--messages-user);
    border-radius: 10px;
    text-align: center;  
  }

  .answer{
    background-color: var(--messages-ia);
    padding: 1rem;
    margin: 1rem;
    width: 80%;
    border-radius: 10px;
    text-align: center;
  }

  input[type="text"]{
    outline: none;
  }

  .question__container{
    padding: 1.5rem;
    background-color: var(--messages-container);
    width: 100%;
    border: 1px solid var(--border-color);
  }

  #question__post{
    background-color: var(--messages-ia);
    color: var(--main-text-color);
    padding: 0.5rem;
    margin-left: 1rem;
  }
  #user__question{
    width: 80%;
  }

  .toggle{
    position: absolute;
    top: 0;
    width: 95%;
    background-color: var(--conversation-history-bg);
    display: flex;
    justify-content: center;
    padding: 0.5rem;
    
  }
  #convToggle{
    background-color: var(--messages-ia);
    color: var(--main-text-color);
  }

  
  @media (max-width: 1290px) {

  .conversation__container{
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  :global(.conversation__content) {
  display: flex;
  flex-direction: column;
  max-width: 100%;
  overflow-y: hidden;
}

  .question,
  .answer {
    max-width: 80%;
  }

  .question__container{
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  #question__post, #user__question{
    width: 50%;
    margin: 0;
  }
}

@media (max-width: 975px) {
  :global(.conversation__content){
    display: flex;
    flex-direction: column;
    max-width: 100%;
  }

  .question,
  .answer {
    width: 100%;
    margin: 1rem; /* pas besoin de margin: auto */
    font-size: medium;
  }
  
  .toggle{
    width:95%;
  }
}

@media(max-width: 640px){
  .question,
  .answer {
    font-size: small;
  }
}

@media(max-width: 640px){
  .question,
  .answer {
    font-size: x-small;
  }
}

</style>