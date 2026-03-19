import { create } from 'zustand'
import type { Movie } from '../types'

type BaseMovieState = {
  baseMovies: Movie[]
  setBaseMovies: (m: Movie[]) => void
}

export const useBaseMovieStore = create<BaseMovieState>((set) => ({
  baseMovies: [],
  setBaseMovies: (m) => set({ baseMovies: m }),
}))

export default useBaseMovieStore