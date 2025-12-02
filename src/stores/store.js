import { get, writable} from "svelte/store";

// const savedKey = localStorage.getItem("apiKeys");
// export let myKey = writable(savedKey) ;

export const message = writable([]);
export const messagesToAdd = writable({
    content:"test de add vers pb",
    is_ai_response: false,
    time: null,
    field: ""
});

export const conv = writable([]);
export const convToAdd = writable({
    title:"conv added"
});

export let idClick = writable(null);
export let idTitle = writable("Choisir une conversation");

export let showMenu = writable(true);



// export async function getMsg() {
//   const id = get(idClick); // ID string
//   if (!id) return;

//   console.log('getidClick', id);

//   const res = await fetch(
//     `http://127.0.0.1:8090/api/collections/messages/records?filter=field="${id}"&sort=+time`
//   );

//   const data = await res.json();
//   console.log("Messages récupérés:", data.items); // Devrait contenir les messages
//   message.set(data.items);

//   // Scroll auto
//   const container = document.querySelector(".conversation__container");
//   if (container) {
//     setTimeout(() => {
//       container.scrollTop = container.scrollHeight;
//     }, 50);
//   }
// }


