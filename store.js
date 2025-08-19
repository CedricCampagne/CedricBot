import { writable } from "svelte/store";

const savedKey = localStorage.getItem("apiKeys");
export let myKey = writable(savedKey) ;

export const messages = writable([]);
export const messagesToAdd = writable({
    id:"",
    content:"test de add a pb",
    is_ai_response: false
});
