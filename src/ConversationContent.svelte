<script>
  import { derived, get } from "svelte/store";
  import { messagesToAdd, myKey,getMsg } from "../store";
  import {message, idClick, idTitle, showMenu} from "../store";
  import Markdown from 'svelte-exmarkdown';
  import { onMount } from "svelte";
  

   function createTimestamp() {
     // Utilisation de Date.now() qui retourne un nombre (millisecondes depuis 1970)
     return Date.now();
   }
  // let monTimestamp = createTimestamp() ;
  // monTimestamp = Number(monTimestamp);
  // console.log(monTimestamp);

  // async function getMsg(){
  //   // `http://127.0.0.1:8090/api/collections/messages/records? &sort=+time`
  //   const pbGet = await fetch(`http://127.0.0.1:8090/api/collections/messages/records?expand = link = ${idClick}`);     
  //   const pbGetData = await pbGet.json();
  //   // console.log(pbGetData.items);
  //   // console.log($message);
  //   message.set(pbGetData.items);
  //   // console.log($message);
  //   document.querySelector('.conversation__container').scrollTop = 0;   
  //   console.log (`reponse get avec expand link idclick : ${message}`)
  // }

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
    link : $idClick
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
    link :$idClick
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
            model: "mistral-large-latest",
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

  // function toggleConv(){
  //   console.log("toggle menu conv");
  //   const menu = document.querySelector(".conversation__history");
  //   const button = document.querySelector('#convToggle');
  //   console.log(menu);
  //   if(menu.style.display === 'none'){
  //     menu.style.display = 'flex';
  //     button.textContent = 'x';
  //   }else{
  //     menu.style.display = 'none';
  //     button.textContent = '+';
  //   }
  // }

   // Pour lire la valeur dans le template
  // const menuVisible =derived(showMenu, $showMenu => $showMenu);
  // console.log(`log de menuvisible ${$menuVisible}`);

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
  <div class="conversation__container">
    <button type="button" id="convToggle" onclick={toggleMenu}>X</button>
    
    <span>Conversation : {$idTitle}</span>
    {#if $idClick === null}
      <p>Merci de choisir ou creer une nouvelle conversation</p>
      {:else if $idClick !== null && $message.length === 0}
      <p>Poser votre premiere question</p>
      {:else}
      {#each $message as e (e.id) }
      {#if e.is_ai_response === false}
    <div class="question">
      <p><Markdown md={e.content} /></p>
    </div>
    {:else}
      <div class="answer ">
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

  .convToggle{
    width: 10%;
  }
    .conversation__content{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 90vh;
    background-color: rgb(250, 248, 248); 
  }

  .conversation__container{
    margin-top: 5rem;
    overflow-y: scroll;
    width: 100%;
    height: 90vh;
    border: 1px solid #000;
    /* border-bottom: none;
    border-left: none; */
  }

  .conversation__container p{
    margin-top: 5rem;
    text-align: center;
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

  .question__container{
    padding: 1rem;
    background-color: rgb(231, 222, 222);
    width: 100%;
    border: 1px solid #000;
    /* border-top: 1px solid #000;
    border-bottom: 1px solid #000;
    border-right: 1px solid #000; */
  }

  #user__question{
    width: 80%;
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