<script>
    
</script>


<section class="form__token">
    <form class ="authentification">
        <label for="token">Merci de renseigner votre clé API Mistral</label>
        <input type="text" id="token">
        <button type="submit">Valider</button>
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
