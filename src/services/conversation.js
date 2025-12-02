
import { get } from 'svelte/store';
import {conv, convToAdd, idClick, idTitle} from '../stores/store.js';
import {getMsg} from './messages.js';

export function SelectConversation(id, title){
    idClick.set(id);
    idTitle.set(title);
    getMsg();
}  

export async function delConv(id){
    const msgDel = await fetch(`http://127.0.0.1:8090/api/collections/messages/records?filter=field='${id}'`)
    console.log('url de del', msgDel);
    const dataToDel = await msgDel.json();
    console.log('dataToDel : ',dataToDel);
          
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
    });

    idClick.set(null);
    await getConv();
    await getMsg();
}

export async function getConv(){
    const pbGet = await fetch('http://127.0.0.1:8090/api/collections/conversations/records');
    const pbGetData = await pbGet.json();
    conv.set(pbGetData.items);
}

export async function postConversation(userConv) {
    let error = null;
    let add = get(convToAdd);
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
        console.log(err);
    }
    getConv();
}

