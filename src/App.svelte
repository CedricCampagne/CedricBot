<script>
  import svelteLogo from './assets/svelte.svg'
  import viteLogo from '/vite.svg'
  import Counter from './lib/Counter.svelte'
  import { onMount } from 'svelte';
  import ConversationHistory from './ConversationHistory.svelte';
  import ConversationContent from './ConversationContent.svelte';
  import Token from './Token.svelte';
  import { myKey } from "../store";

</script>

<main>
  <div class="main__container">    
     {#if !$myKey }
      <Token></Token>
      {:else}
      <ConversationHistory></ConversationHistory>
      <ConversationContent></ConversationContent>
    {/if}
  </div>
</main>

<style>
  .main__container{
    display: flex;
    padding: 2rem;
    width: 80%;
    margin: auto;
  }

  @media (max-width: 975px){
    .main__container{
        display: flex;
        flex-direction: column;
        padding: 0rem;
    }
  }

  @media (max-width: 640px){
    .main__container{
      display: flex;
      flex-direction: column;
    }
  }
</style>
