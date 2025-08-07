import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react"
import { getCollections } from "../lib/helper/updateLocalStorage"

interface CollectionContextProps{
    children:ReactNode
}

type CollectionContextType = {
    collections:Array<{name:string,url:string}>
    setCollections:Dispatch<SetStateAction<Array<{name:string,url:string}>>>
}

const CollectionContext = createContext<CollectionContextType | null>(null)

// eslint-disable-next-line
export function useCollection(){
    const context = useContext(CollectionContext);

    if(!context){
        throw Error('Context out of boundry!');
    }

    return context;
}

export default function CollectionContextProvider({children}:CollectionContextProps ){
    const [collections,setCollections]=useState<Array<{name:string,url:string}>>([])

    useEffect(()=>{
        const currentCollections = getCollections();
        setCollections(currentCollections)
    },[])
    return(
        <CollectionContext.Provider value={{
            collections,setCollections
        }}>
            {children}
        </CollectionContext.Provider>
    )
}