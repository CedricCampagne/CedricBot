<script>
  export let conversationHistoryTitle = "Conversations";

  import { onMount } from "svelte";
  import {conv, idClick, showMenu} from '../stores/store.js';
  import { fly } from "svelte/transition";
  import { delConv, postConversation,getConv, SelectConversation } from "../services/conversation.js";
  
  let userConv = "";
  let error = null;
  
  onMount(async ()=>{
    await getConv();
    console.log(`idclik  onmount est : ${$idClick}`);
  })
</script>

{#if $showMenu}
<section class="conversation__history" transition:fly={{duration: 600, x: -200}}>
    <h2 class="conversation__title">{conversationHistoryTitle}</h2>  
     {#each $conv as conversation }
        <li><button class="li_conv" type="button" on:click={()=> SelectConversation(conversation.id, conversation.title)}>{conversation.title}</button>
        <button class="li__delete" on:click={()=>delConv(conversation.id)}>X</button></li>
     {/each}
      <div class="conversation__input">
        <input type="text" id="conversation__title" bind:value={userConv} on:keydown={(e) => {e.key === "Enter" && postConversation(userConv);userConv="";}} placeholder="Nouveau titre de conversation">
        <button type="button" class="conversion__add" on:click={() => {postConversation(userConv); userConv="";}} >Créer</button>
      </div>     
</section>
{/if}

<style>  
  .conversation__history{
    background-color: var(--conversation-history-bg);
    color: #fff;
    width: 200px;
    height: 90vh;
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
  }

  h2{
      font-size: 1.5rem;
      font-weight: bold;
      padding: 0.5rem 0.5rem;
      border-bottom: 2px solid #fff;
  }

  .conversation__title{
    margin-bottom: 1rem;
  }

  li{
    margin: 0.5rem;
    padding: 0.2rem;
    cursor: pointer;
    list-style: none;
  }

  .li_conv{
    all: unset;
  }

  .li_conv:hover {
    background-color: var(--conversation-history-bg);
    color: #4A7DFF;
    transition: 0.3s ease-in-out;
  }

  .li__delete{
    color: #4A7DFF;
    background-color: #fff;
    border: none;
    cursor: pointer;
    margin-left: 0.5rem;
  }

  .li__delete:hover{
    color: #4A7DFF;
    background-color: var(--conversation-history-bg);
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

  input[type="text"]{
    outline: none;
    padding: 0.5rem;    
  }

  .conversion__add{
    color: #fff;
    background-color: var(--messages-ia);
    border: none;
    cursor: pointer;
    padding: 0.5rem; 
  }
  
  @media (max-width: 975px){
    .conversation__history{
    width: 100%;
    height: auto;
    align-items: center;
  }

  }
</style>