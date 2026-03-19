import { useEffect, useState } from "react"
import type {TMDBResponse, Movie} from "../types"

import useBaseMovieStore from "../store/movieStore"
const token = import.meta.env.VITE_TMDB_AUTH_TOKEN

const API_URL = 'https://api.themoviedb.org/3/movie/popular'

export const usePopulerMovies = () => {
  const [movies, setMovies] = useState<Movie[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const setBaseMovies = useBaseMovieStore(state => state.setBaseMovies)
  
  useEffect(() => {
    async function fetchPopularMovies() {



      if (!token) {
        setError('Missing TMDB_AUTH_TOKEN environment variable');
        setLoading(false);
        return;
      }

      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          API_URL,
          {
            headers: {
              accept: 'application/json',
              Authorization: `Bearer ${token}` 
            }
          }
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch movies: ${response.statusText}`);
        }

        const data = (await response.json()) as TMDBResponse;

        setMovies(data.results)
        setBaseMovies(data.results)
        console.log(data.results);
        
        // setResults(data.results)
      } catch (error) {
        console.error('Error fetching trending movies', error)
        setError((error as Error).message);
      } finally{
        setLoading(false)
      }
    }

    
  
    fetchPopularMovies()
  }, [])

  return {movies, error, loading}
}