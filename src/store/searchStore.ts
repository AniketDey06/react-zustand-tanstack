import {create} from 'zustand'
import type {Movie} from '../types'
import MOCK_DATA from '../data/mockdata.json'

let debounceTimer: ReturnType<typeof setTimeout> | null = null
const DEBOUNCE = 2

type SearchState = {
    query: string
    results: Movie[]
    setQuery: (q: string) => void
    setResult: (r: Movie[]) => void
    performSearch: (q: string) => void
}

export const useSearchStore = create<SearchState>((set) => ({
    query: '',
    results: [] as Movie[],
    setQuery: (q: string) => set({query: q}),
    setResult: (r: Movie[]) => set({results: r}),
    performSearch: (q: string) => {
        set({query: q})

        if (debounceTimer) {
            clearTimeout(debounceTimer)
        }

        debounceTimer = setTimeout(() => {
            const qTrime = q.trim()

            if (qTrime === "") {
                set({results: []})
                return
            }

            const results = (MOCK_DATA.results as Movie[]).filter((movie: Movie) => 
                movie.name.toLowerCase().includes(qTrime.toLowerCase())
            ) as Movie[]

            set({results})
            console.log('Search results:', results)
        }, DEBOUNCE*1000)
    }
}))

export default useSearchStore