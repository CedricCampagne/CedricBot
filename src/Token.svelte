<script>
    import { myKey } from "../store";
    // export let myKey = localStorage.getItem("apiKeys");
   export let apiKey = localStorage.getItem("apiKeys");
    myKey.set(apiKey);
    console.log(`apikey est ${apiKey}`);
    console.log(`myKey est ${$myKey}`);
    // myKey.set(apiKey);
    // console.log(!$myKey);
    // console.log(`log depuis token ${$myKey}`);
    let keyInput = "";
    function tokenAdd(event){
        event.preventDefault();
        console.log(keyInput);
        localStorage.setItem("apiKeys" , keyInput);
        apiKey = localStorage.getItem("apiKeys");
        myKey.set(apiKey);
        console.log("Clé API actuelle :", $myKey);
        console.log($myKey);
    }
</script>

<section class="form__token">
    <form class ="authentification">
        {#if !$myKey}
            <p>Pas de clé API enregistrée.</p>
            <label for="token">Merci de renseigner votre clé API Mistral</label>
            <input type="text" id="token" bind:value={keyInput}>
            <button type="submit" onclick={tokenAdd}>Valider</button>
        {:else}
            <p>Votre clé API est enregistrée</p>
            <!-- {:else}
            <p>Votre clé API mistral est bien enregistrée</p>   
            <button type="submit">Continuer vers l'application</button> -->
        {/if}
    </form>
</section>
<style>
    .form__token{
        width: 50%;
        margin: 5rem auto;
        background-color: rgb(59, 55, 55);
        border-radius: 10px;
         color: #fff;
    }

    .authentification{
        border: 2px solid rgb(59, 55, 55);
        border-radius: 10px;
        padding: 2rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        
    }

    label, #token, button{
        margin: 1rem;
        width: 90%;
        text-align: center;
    }

    button{
        width: 50%;
       
    } 
</style>
