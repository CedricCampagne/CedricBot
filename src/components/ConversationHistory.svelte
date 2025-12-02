<script>
  export let conversationHistoryTitle = "Conversations";
  import { onMount } from "svelte";
  import {conv, convToAdd, idClick, getMsg, idTitle, showMenu} from '../stores/store.js';
  import { get } from "svelte/store";
  import { fade, fly, slide } from "svelte/transition";

  async function delConv(id){
    console.log(`del ${id}`);

    const msgDel = await fetch(`http://127.0.0.1:8090/api/collections/messages/records?filter=field='${id}'`)
    console.log('url de del', msgDel);
    const dataToDel = await msgDel.json();
    console.log(dataToDel);
    
      
    for (const msg of dataToDel.items){
      await fetch(`http://127.0.0.1:8090/api/collections/messages/records/${msg.id}`,{
        method:'DELETE'
      });
    }

    const convDel = await fetch(`http://127.0.0.1:8090/api/collections/conversations/records/${id}`,{
      method:'DELETE',
      headers:{
        'Content-Type': 'application/json'
      }     
    })
    $idClick = null;
    await getConv();
    await getMsg();
  }

  let userConv = "";
  let error = null;
  // let userConvTitlte = $state("");
  async function getConv(id){
    const pbGet = await fetch('http://127.0.0.1:8090/api/collections/conversations/records');
    const pbGetData = await pbGet.json();
    console.log(pbGetData.items);
    // console.log($conv);
    conv.set(pbGetData.items);
    console.log('$conv', $conv);
    // idClick.set()
    }

  onMount(async ()=>{
    await getConv();
    console.log(`idclik  onmount est : ${$idClick}`);
  })

  function test(id, title){
    // console.log(`1 click sur ${id}`);
    idClick.set(id);
    console.log(`idClick est : ${id}`);
    idTitle.set(title);
    console.log(`idClick est : ${idTitle}`);
    getMsg();
  }

  async function postConversation() {
    let add = get(convToAdd);
    console.log('postConversation() add = get');
    console.log(add);
    convToAdd.set({
      ...add,title: userConv
    })
    add = get(convToAdd);

    try{
      const convPost = await fetch('http://127.0.0.1:8090/api/collections/conversations/records',{
        method: 'POST',
        headers:{
          'Content-Type': 'application/json'
        },
        body:JSON.stringify(add)
      })

      if(!convPost.ok){
        throw new Error (`Erreur PB : ${convPost.status}`);
      }
      const result = await convPost.json();
      console.log(`Conversation ajouté : ${result.id}`);
    }catch(err){
      error =err.message;
      alert(`l'application a rentré un probleme : ${error}`);
      console.log(err);
    }
    userConv = "";
    getConv();
  }
 
</script>
{#if $showMenu}
<section class="conversation__history" transition:fly={{duration: 600, x: -200}}>
    <h2 class="conversation__title">{conversationHistoryTitle}</h2>  
     {#each $conv as conversation }
        <li><button class="li_conv" type="button" onclick={()=>{test(conversation.id,conversation.title)}}>{conversation.title}</button>
        <button class="li__delete" onclick={()=>{delConv(conversation.id)}}>X</button></li>
     {/each}
      <div class="conversation__input">
        <input type="text" id="conversation__title" bind:value={userConv} onkeydown={(e) => e.key === "Enter" && postConversation()} placeholder="Nouveau titre de conversation">
        <button type="button" class="conversion__add"  onclick={postConversation}>Créer</button>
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

  .conversation__menu{
    display: flex;
    align-items: flex-start;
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