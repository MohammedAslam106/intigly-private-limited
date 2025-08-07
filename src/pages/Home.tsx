import { useInfiniteQuery } from "@tanstack/react-query";
import PokemonCard from "../components/PokemonCard";
import { Loader2, Plus, X } from "lucide-react";
import {useIntersect} from "../hooks/useIntersect";
import { useEffect, useMemo } from "react";
import { fakeDelay } from "../lib/helper/fakeDelay";
import { useCollection } from "../context/CollectionContext";
import { updateLocalStorage } from "../lib/helper/updateLocalStorage";


export default function Home( ){

    const {data,fetchNextPage,isFetchingNextPage,hasNextPage} = useInfiniteQuery<{
        count: number;
        next: string | null;
        previous: string | null;
        results: {
            name: string;
            url: string;
        }[];
    }
    >({
        queryKey:['pokemons'],
        queryFn:async ({pageParam})=>{
            const res = await (await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${pageParam}&limit=6`)).json()
            await fakeDelay(1000)
            return res
        },
        getNextPageParam:(lastPage)=>{
            if (!lastPage.next) return undefined; // no more pages
            const url = new URL(lastPage.next);
            // console.log(url.searchParams.get('offset'))
            return Number(url.searchParams.get("offset")); // extract offset
        },
        initialPageParam:0
    })

    const {ref,isIntersecting} = useIntersect({threshold:0.75})

    const {collections,setCollections} = useCollection()

    const myCollections = useMemo(()=>{
        return collections?.reduce((acc:string[],cur)=>{
            acc.push(cur.name)
            return acc
        },[])
    },[collections])

    useEffect(() => {
        if (isIntersecting && hasNextPage && !isFetchingNextPage) {
            console.log(isIntersecting)
            fetchNextPage();
        }
    }, [isIntersecting]);

    return(
        <>
            <div className={`min-h-[calc(100vh-176px)] bg-purple-500 w-full`}>
                <div className=" w-full grid grid-cols-[repeat(auto-fit,minmax(0,350px))] xl:grid-cols-[repeat(3,350px)] justify-center items-center gap-5 py-6 px-5">
                    {
                        data?.pages.flatMap((page)=>
                            page.results.map((item)=>{
                                return(
                                    <div key={item.name} className=" relative">
                                        <PokemonCard  pokemon={item} />

                                        {/* ADD OR REMOVE BTN */}
                                        <div className=" absolute top-5 right-5">
                                            {
                                                myCollections.includes(item.name)

                                                ? 

                                                <button onClick={()=>{
                                                    const updatedCollections = collections.filter((col)=>col.name!==item.name)
                                                    updateLocalStorage({data:updatedCollections});
                                                    setCollections(updatedCollections)
                                                }} className={` px-1.5 py-1.5 rounded-full shadow bg-red-400 font-semibold`}>
                                                    <X size={20} className=" stroke-3 text-white"/>
                                                </button>

                                                :

                                                <button 
                                                onClick={()=>{
                                                    updateLocalStorage({data:[...collections,item]});
                                                    setCollections([...collections,item])
                                                }} className={` px-1.5 py-1.5 rounded-full shadow bg-green-400 font-semibold`}>
                                                    <Plus size={20} className=" stroke-3 text-white" />
                                                </button>
                                            }

                                        </div>
                                    </div>
                                )
                            })
                        )
                    }
                </div>

                <div className=" flex justify-center items-center py-2.5">
                    <p className=" text-white text-lg font-semibold">
                        Loading more pokemon...
                    </p>
                    <Loader2 size={25} color="white" className=" animate-spin" />
                </div>
            </div>

            <div className=" bg-purple-500 w-full h-2" ref={ref} />
        </>
    )
}
