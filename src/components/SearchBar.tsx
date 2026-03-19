import { Search } from 'lucide-react';
import React, { useState } from 'react';
import useSearchStore from "../store/searchStore";
import useBaseMovieStore  from '../store/movieStore';
import { useNavigate } from '@tanstack/react-router'
import performSearch from '../lib/performSearch';


const SearchBar = () => {
    const navigate = useNavigate()
     // You can replace this with your actual logic to show/hide the search input
    const [shouldShowSearch, setShouldShowSearch] = useState(false)

    const baseMovies = useBaseMovieStore(state => state.baseMovies)
    const setResult = useSearchStore(state => state.setResult)

   
    const handleBlur = () => {
        setShouldShowSearch(false);
    }
    const handleSearchClick = () => {
        setShouldShowSearch(true);
    };


    const searchQuery = (query: string) => {
        const matchtitle = performSearch(query, baseMovies)
        console.log(baseMovies);
        
        setResult(matchtitle.data)

        navigate({
            to: '/search',
            search: (prev) => ({
                ...prev,
                movie: query,
            }),
        })
    };


    const handleSearchQueryChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const query = event.target.value;

        searchQuery(query);

    };

    return (
        <>
            {shouldShowSearch ? (
                <div className="flex items-center bg-black/80 border border-white/20 rounded-sm px-3 py-2 min-w-[280px] backdrop-blur-sm">
                    <Search
                        size={20}
                        className="text-white/70 mr-3 flex-shrink-0"
                    />
                    <input
                        className="bg-transparent text-white placeholder:text-white/60 text-sm focus:outline-none flex-1 font-normal"
                        type="text"
                        placeholder="Titles, people, genres"
                        aria-label="Search"
                        onChange={handleSearchQueryChange}
                        onBlur={handleBlur}
                        autoFocus
                    />
                </div>
            ) : (
                <button
                    onClick={handleSearchClick}
                    className="p-2 hover:bg-white/10 rounded-sm transition-colors duration-200"
                    aria-label="Search"
                >
                    <Search size={24} className="text-white" />
                </button>
            )}
        </>
    )
}

export default SearchBar
