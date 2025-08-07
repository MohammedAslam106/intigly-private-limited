

// import { useMemo } from "react";
import PokemonCard from "../components/PokemonCard";
import { useCollection } from "../context/CollectionContext";
import { closestCenter, DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, rectSortingStrategy, SortableContext, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { updateLocalStorage } from "../lib/helper/updateLocalStorage";
import { X } from "lucide-react";
import { useEffect } from "react";

export default function Collections() {

    const { collections, setCollections } = useCollection()

    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { delay: 250, tolerance: 5 } }),
        useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } }),
        // useSensor(PointerSensor, {activationConstraint:{delay:250, tolerance:5}}),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    // const [activeId, setActiveId] = useState<string | null>(null);

    // function handleDragStart(event: DragStartEvent) {
    //     setActiveId(event.active.id as string);
    // }

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        if (over && active.id !== over.id) {

            function updateArray(items: { name: string; url: string }[]) {
                const oldIndex = items.findIndex((col) => col.name == active.id.toString() as string);
                const newIndex = items.findIndex((col) => col.name == over?.id.toString() as string);
                return arrayMove(items, oldIndex, newIndex);
            }

            updateLocalStorage({ data: updateArray(collections) })
            setCollections((items) => {
                return updateArray(items)
            });
        }
        // setActiveId(null);
    }

    useEffect(()=>{
        const visitedBefore = localStorage.getItem('visitedBefore')
        if(visitedBefore){
            return
        }
        
        alert('Press the card longer for draggable to work.')

        localStorage.setItem('visitedBefore','Yes')
    },[])

    if (collections.length == 0) {
        return (
            <div className={`min-h-[calc(100vh-176px)] bg-purple-500 w-full flex justify-center items-center`}>
                <p className=" text-white text-xl">
                    You don't have any collections!
                </p>
            </div>)
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            // onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            {/* <div style={{ overflow: "auto", maxHeight: 400 }}> */}
            <SortableContext items={collections.map((item) => item.name)} strategy={rectSortingStrategy}>
                <div className={`min-h-[calc(100vh-176px)] bg-purple-500 w-full `}>
                    <div className=" w-full grid grid-cols-[repeat(auto-fit,minmax(0,350px))] xl:grid-cols-[repeat(3,350px)] justify-center items-center gap-5 py-6 px-5">
                        {collections.map((item) => {

                            return (
                                <SortableItem key={item.name} pokemon={item} />
                            )
                        })}
                    </div>
                </div>
            </SortableContext>
            {/* </div> */}
            {/* <DragOverlay>
                {activeId ? <Item id={activeId} /> : null}
            </DragOverlay> */}
        </DndContext>
    );
}


function SortableItem({ pokemon }: { pokemon: { name: string; url: string } }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: pokemon.name });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.3 : 1,
        // Optionally, offer visual feedback
        zIndex: isDragging ? 2 : 1,
    };

    const { collections, setCollections } = useCollection()

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className=" relative"
        >
            <PokemonCard pokemon={pokemon} />

            {/* ADD OR REMOVE BTN */}
            <div className=" absolute top-5 right-5">
                <button onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    const updatedCollections = collections.filter((col) => col.name !== pokemon.name)
                    updateLocalStorage({ data: updatedCollections });
                    setCollections(updatedCollections)
                }} className={` px-1.5 py-1.5 rounded-full shadow bg-red-400 font-semibold`}>
                    <X size={20} className=" stroke-3 text-white" />
                </button>
            </div>
        </div>
    );
}