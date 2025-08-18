<script>
    export let conversationHistoryTitle = "Conversations";
</script>

<section class="conversation__history">
      <h2 class="conversation__title">{conversationHistoryTitle}</h2>
    <ul>
        <li>conversation 1 <button class="li__delete">X</button></li>
        <li>conversation 2 <button class="li__delete">X</button></li>
        <li>conversation 3 <button class="li__delete">X</button></li>
        <li>conversation 4 <button class="li__delete">X</button></li>
      </ul>
      <div class="conversation__input">
        <input type="text" id="conversation__title" placeholder="Nouveau titre de conversation">
        <button type="button" class="conversion__add">Créer</button>
      </div>     
</section>



<style>
  h2{
    font-size: 1.5rem;
    font-weight: bold;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #fff;
  }

  .conversation__history{
    background-color: rgb(59, 55, 55);
    color: #fff;
    width: 200px;
    height: 90vh;
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
  }

  .conversation__title{
    margin-bottom: 1rem;
  }

  li{
    margin: 0.5rem;
    padding: 0.2rem;
    cursor: pointer;
  }

  li:hover {
    background-color : rgb(221, 221, 221);
    color: #000;
    transition: 0.3s ease-in-out;

  }

  .li__delete{
    color: #fff;
    background-color: blue;
    border: none;
    cursor: pointer;
    margin-left: 0.5rem;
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
    background-color: blue;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
   
  }

  
  @media (max-width: 640px){
    .conversation__history{
    width: 100%;
    height: auto;
    align-items: center;
  }


  }
</style>