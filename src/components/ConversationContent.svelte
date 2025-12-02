<script>
  import {message, idClick, idTitle, showMenu} from "../stores/store.js";
  import Markdown from 'svelte-exmarkdown';
  import { onMount } from "svelte";
  import { getMsg, sendToMistral } from '../services/messages.js';

  onMount(() => {
    const unsubscribe = idClick.subscribe((value) => {
      if (value) {
        getMsg();
      }
    });
    return unsubscribe; // pour nettoyer la subscription quand le composant est détruit
  });

  let answer = $state([]);
  let questionAsk = $state("Merci de poser une question");
  let error = null;
  let loading = false;

  let userQuestion = $state("");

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
    <button type="button" id="convToggle" on:click={()=>toggleMenu}>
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
    <input type="text" id="user__question" on:keydown={(e) => {e.key === "Enter" && sendToMistral(userQuestion);userQuestion="";}} placeholder="Tapez votre message..." bind:value={userQuestion}>
    <button type="submit" id="question__post" on:click={ () => {sendToMistral(userQuestion);userQuestion="";}}>Poser la question</button>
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