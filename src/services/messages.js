import { get, writable } from "svelte/store";
import { idClick, message, messagesToAdd } from "../stores/store";
import { myKey } from "./key.js";

export function createTimestamp() {
     // Utilisation de Date.now() qui retourne un nombre (millisecondes depuis 1970)
     return Date.now();
}
export async function getMsg() {
    const id = get(idClick);
    if (!id) return;

    // console.log('getidClick', id);

    const res = await fetch(
        `http://127.0.0.1:8090/api/collections/messages/records?filter=field="${id}"&sort=+time`
    );

    const data = await res.json();
    // console.log("Messages récupérés:", data.items); 
    message.set(data.items);

    // Scroll auto
    const container = document.querySelector(".conversation__container");
    if (container) {
        setTimeout(() => {
        container.scrollTop = container.scrollHeight;
        }, 50);
    }
}

export async function postQuestion(userQuestion) {
    let add = get(messagesToAdd);
    messagesToAdd.set({
        ...add, content: userQuestion,
        is_ai_response: false,
        time: createTimestamp(),
        field : get(idClick)
    });

    add = get(messagesToAdd);
    console.log('message a add =',add);
        try{
            const payload = {
                content: userQuestion,
                is_ai_response: false,
                time: Date.now(),
                field: get(idClick)
            };
        const pbPost = await fetch('http://127.0.0.1:8090/api/collections/messages/records',{
        method:"POST",
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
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

export async function postResponse(newAnswer) {
    let add = get(messagesToAdd);
    messagesToAdd.set({
    ...add, content: newAnswer,
    is_ai_response: true,
    time: createTimestamp(),
    field :get(idClick)
    });

    add = get(messagesToAdd);
    console.log('post response log', add);
    const playload = {
        content: newAnswer,
        is_ai_response: true,
        time: Date.now(),
        field: get(idClick)
    }
        try{
        const pbPost = await fetch('http://127.0.0.1:8090/api/collections/messages/records',{
        method:"POST",
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(playload)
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

export async function sendToMistral(userQuestion ){
    let answer = [];

    if(!userQuestion){
        console.log("chaine vide ou falsy");
        alert("Merci de poser votre question");
        return;
    }

    
    try{
        const response = await fetch("https://api.mistral.ai/v1/chat/completions",{
            method: "POST",
            headers: {
                "Authorization": `Bearer ${get(myKey)}`,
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
    const newAnswer = data.choices[0].message.content;
    await postQuestion(userQuestion);
    await postResponse(newAnswer);
    await getMsg();

    userQuestion ="";
    } catch (err){
        let error =err.message;
      alert(`l'application a rentré un probleme : ${err.message}`);
      console.log(err);
    }
  }