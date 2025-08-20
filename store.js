import { writable } from "svelte/store";

const savedKey = localStorage.getItem("apiKeys");
export let myKey = writable(savedKey) ;

export const message = writable([]);
export const messagesToAdd = writable({
    id:"",
    content:"test de add vers pb",
    is_ai_response: false,
    time: null
});

