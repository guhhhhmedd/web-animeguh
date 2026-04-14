import Link from "next/link"
import InputSearch from "./inputSearch"

const Navbar = () =>{
    return(
        <header className="bg-amber-300 ">
            <div className="flex md:flex-row flex-col justify-between md:items-center p-4 gap-2">
                <Link className="font-bold text-2xl text-gray-950" href="/">AnimeGuh</Link>
                <InputSearch />
            </div>
        </header>
    )
}

export default Navbar