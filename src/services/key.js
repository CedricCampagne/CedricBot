import { writable } from "svelte/store";

export const myKey = writable("");

export function loadKey(){
    const savedKey = localStorage.getItem("apiKeys");
    if(savedKey){
        myKey.set(savedKey);
    }
}

export function savedKey(key){
    localStorage.setItem("apiKeys", key);
    myKey.set(key);
}

export function clearKey(){
    localStorage.removeItem("apiKeys");
    myKey.set("");
}