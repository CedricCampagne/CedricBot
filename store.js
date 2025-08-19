import { writable } from "svelte/store";

const savedKey = localStorage.getItem("apiKeys");
export let myKey = writable(savedKey) ;