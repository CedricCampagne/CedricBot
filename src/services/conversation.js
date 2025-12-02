
import { get } from 'svelte/store';
import {conv, convToAdd, idClick, getMsg, idTitle} from '../stores/store.js';

export function SelectConversation(id, title){
    // console.log(`1 click sur ${id}`);
    idClick.set(id);
    // console.log(`idClick est : ${id}`);
    idTitle.set(title);
    // console.log(`idClick est : ${idTitle}`);
    getMsg();
}  

export async function delConv(id){
    console.log(`del ${id}`);

    const msgDel = await fetch(`http://127.0.0.1:8090/api/collections/messages/records?filter=field='${id}'`)
    console.log('url de del', msgDel);
    const dataToDel = await msgDel.json();
    console.log(dataToDel);
    
      
    for (const msg of dataToDel.items){
      await fetch(`http://127.0.0.1:8090/api/collections/messages/records/${msg.id}`,{
        method:'DELETE'
      });
    }

    const convDel = await fetch(`http://127.0.0.1:8090/api/collections/conversations/records/${id}`,{
      method:'DELETE',
      headers:{
        'Content-Type': 'application/json'
      }     
    })
    // $idClick = null;
    idClick.set(null);
    await getConv();
    await getMsg();
}

export async function getConv(){
const pbGet = await fetch('http://127.0.0.1:8090/api/collections/conversations/records');
const pbGetData = await pbGet.json();
console.log('pgGetData',pbGetData.items);
conv.set(pbGetData.items);
console.log('conv', get(conv));
}

export async function postConversation(userConv) {
    // let userConv = "";
    let error = null;
    // let add = get(convToAdd);
    let add = get(convToAdd);
    console.log('postConversation() add = get',add.title);
    console.log(add);
    convToAdd.set({...add,title: userConv})
    add = get(convToAdd);
    console.log('postConversation() add = modife',add.title);
    try{
        const convPost = await fetch('http://127.0.0.1:8090/api/collections/conversations/records',{
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({title : userConv})
        })

        if(!convPost.ok){
        throw new Error (`Erreur PB : ${convPost.status}`);
        }
        const result = await convPost.json();
        console.log(`Conversation ajouté : ${result.id}`);
    }catch(err){
        error =err.message;
        alert(`l'application a rentré un probleme : ${error}`);
        console.log(err);
    }
    // userConv = "";
    getConv();
}

