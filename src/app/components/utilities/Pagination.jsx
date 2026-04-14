const Pagination = ({ page, lastPage, setPage }) => {

const scrollTop = () => {
    window.scrollTo({
        behaviour: "smooth",
        top: 0        
    })
}

const handleNextPage = () => {
    setPage((nextState) => nextState + 1)
    scrollTop()
}

const handlePrevPage = () => {
    setPage((prevState) => prevState - 1)
}

    return (
        <div className="flex justify-center items-center py-4 px-2 gap-4">
            {page <= 1 ? null :
            <button button onClick={handlePrevPage} className="rounded p-1 text-amber-50 bg-red-600 transition-all hover:bg-amber-50 hover:text-gray-950 cursor-pointer">prev</button>
            }

            <p>{page} of {lastPage}</p>

            {page >= lastPage ? null:
            <button onClick={handleNextPage} className="rounded p-1 text-amber-50 bg-red-600 transition-all hover:bg-amber-50 hover:text-gray-950 cursor-pointer">next</button>
            }
        </div>
    )
}

export default Pagination