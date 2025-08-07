import { useQuery } from "@tanstack/react-query";
import type { Pokemon } from "../lib/types/pokemon";
import {Loader2, } from 'lucide-react'
import { useMemo } from "react";
// import {  updateLocalStorage } from "../lib/helper/updateLocalStorage";
// import { useCollection } from "../context/CollectionContext";

interface PokemonCardProps{
    pokemon:{
        name: string;
        url: string;
    }
}

export default function PokemonCard({pokemon}:PokemonCardProps ){
    const {data,isLoading} = useQuery<Pokemon>({queryKey:[`pokemon-${pokemon.name}`],queryFn:async()=>{
        const res = await(await fetch(pokemon.url)).json()
        return res;
    }})

    // const [collections,setCollections] = useState<Array<{name:string,url:string}>>([])

    const stats= useMemo(()=>{
        const newStats = data?.stats.reduce((acc:{name:string,stat:number}[],curVal)=>{
            if(['hp','attack','defense'].includes(curVal.stat.name)){
                acc.push({name:curVal.stat.name,stat:curVal.base_stat})
            }
            return acc
        },[])

        return newStats
    },[data])

    const types = useMemo(()=>{
        const newTypes = data?.types.map((item)=>{
            return item.type.name;
        })
        
        return newTypes
    },[data])


    // useEffect(()=>{ 
    //     const newCollections = getCollections()

    //     setCollections(newCollections)
    // },[setCollections])

    if(isLoading){
        return(
            <div className=" w-full min-h-screen justify-center items-center">
                <Loader2 size={24} className=" animate-spin" />
            </div>
        )
    }
    return(
        <div className=' bg-white flex flex-col justify-center items-center gap-1 px-5 py-6 rounded-2xl relative before:absolute before:top-[-2px] before:h-[5px] before:content-[""] before:left-[2.5%] before:w-[95%] before:bg-gradient-to-r before:from-red-500 before:via-blue-500 before:to-green-500 before:rounded-t-[25px]
'>
            <div className=" size-26 bg-pink-400 rounded-full shadow flex justify-center">
                <img src={data?.sprites.front_default || ''} alt={`Pokemon-${pokemon.name}`} />
            </div>
            <p className=" font-bold text-lg mt-4">
                {pokemon.name.toLocaleUpperCase()}
            </p>

            {/* TYPES */}
            <div className=" flex flex-wrap justify-center items-center gap-4">
                {
                    types?.map((item)=>{
                        return(
                            <p key={item} className={` ${item} w-fit px-2.5 text-sm rounded-full shadow leading-[14px] py-1`}  >{item}</p>
                        )
                    })
                }
            </div>

             {/* STASCK */}
            <div className=" flex justify-between items-center gap-2 w-full mt-2">
                {
                    stats?.map((item)=>{
                        return(
                            <div key={item.name} className=" flex flex-col justify-center items-center gap-0">
                                <p className=" text-blue-500 font-bold leading-[18px]">
                                    {item.stat}
                                </p>
                                <p className=" uppercase leading-[18px]">
                                    {item.name}
                                </p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}