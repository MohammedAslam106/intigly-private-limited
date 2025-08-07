import { Link } from "react-router";
import { useCollection } from "../context/CollectionContext";


export default function Header( ){
    const {collections} = useCollection()
    return(
        <div className=' bg-white text-black w-full px-4'>
            <div className=" w-full py-5 flex justify-center items-center flex-col gap-4">
                <p className=" font-bold text-2xl md:text-4xl text-center">
                    🔥 Pokemon Collection App
                </p>
                <p className=" text-center">
                    Discover, collect, and organize your favorite Pokemon!
                </p>
                
                <div className=" flex justify-center items-center gap-5">
                    <Link to={'/'} className=" text-center flex justify-center items-center gap-2 bg-purple-700 text-white px-1.5 py-2 sm:px-4 sm:py-3 rounded-full font-semibold leading-[16px]">
                        &#x1F50D; Discover Pokemon
                    </Link>

                    <Link to={'/collections'} className=" text-center flex justify-center items-center gap-2 bg-blue-500 text-white px-1.5 py-2 sm:px-4 sm:py-3 rounded-full font-semibold leading-[16px]">
                        &#128218; My Collection ({collections.length})
                    </Link>
                </div>
            </div>
        </div>
    )
}