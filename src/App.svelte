<script>
  import svelteLogo from './assets/svelte.svg'
  import viteLogo from '/vite.svg'
  import Counter from './lib/Counter.svelte'
  import ConversationHistory from './ConversationHistory.svelte';
  import ConversationContent from './ConversationContent.svelte';
</script>

<main>
  <div class="main__container">
    <ConversationHistory></ConversationHistory>
    <ConversationContent></ConversationContent>
  </div>
</main>

<style>
  .main__container{
    display: flex;
    padding: 2rem;
  }

  @media (max-width: 615px){
    .main__container{
      display: flex;
      flex-direction: column;
    }
  }
</style>
