import { get, writable } from "svelte/store";

const savedKey = localStorage.getItem("apiKeys");
export let myKey = writable(savedKey) ;

export const message = writable([]);
export const messagesToAdd = writable({
    id:"",
    content:"test de add vers pb",
    is_ai_response: false,
    time: null,
    link: ""
});

export const conv = writable([]);
export const convToAdd = writable({
    id:"",
    title:"conv added"
});

export let idClick = writable(null);
export let idTitle = writable("Choisir une conversation");

export let showMenu = writable(true);



export async function getMsg(){
    const id = get(idClick);
    console.log(`valeur idclik dans fonction getMsg : ${id}`);
    // `http://127.0.0.1:8090/api/collections/messages/records? &sort=+time`
    const pbGet = await fetch(`http://127.0.0.1:8090/api/collections/messages/records?filter=link="${id}"&expand=link&sort=+time`);
    const pbGetData = await pbGet.json();
    // console.log(pbGetData.items);
    // console.log($message);
    message.set(pbGetData.items);
     message.subscribe(value =>{
         console.log(JSON.stringify(value, null, 2));
     })
    document.querySelector('.conversation__container').scrollTop = 0;
    // console.log (`reponse get avec expand link idclick : ${message}`)
  }

