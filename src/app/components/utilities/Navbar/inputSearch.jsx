"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { useRouter } from "next/navigation";
import { useRef } from "react";


const InputSearch = () => {
  const searchRef = useRef()
  const router = useRouter()


  const handleSearch = (event) =>{
    event.preventDefault()
    const keyword = searchRef.current.value

    if (!keyword) return;

    router.push(`/search/${keyword}`)
    
  }

  const handleKeyDown = (event) =>{
    if (event.key === "Enter"){
      handleSearch(event);
    }
  }

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Cari Anime"
        className="bg-amber-100 text-gray-950 border border-gray-300 rounded px-2 py-2 w-full"
        ref={searchRef}
        onKeyDown = {handleKeyDown}
        />
        <button className="absolute top- end-0 size-10 cursor-pointer " onClick={handleSearch}>
        <MagnifyingGlassIcon size={24} color="black"/>
        </button>  
      
    </div>
  );
};

export default InputSearch;
