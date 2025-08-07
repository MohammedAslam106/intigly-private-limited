

export function updateLocalStorage({data}:{data:Array<{name:string,url:string}>}){
    return localStorage.setItem('collections',JSON.stringify(data));
}

export function getCollections(){
    return JSON.parse(localStorage.getItem('collections') || '[]') as Array<{name:string,url:string}>;
}