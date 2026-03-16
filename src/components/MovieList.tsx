import type { Movie, MovieListProps } from "../types"
import MovieCard from "./MovieCard"

const MovieList = ({movies}:MovieListProps) => {
  return (
    <div className="w-full">
      <ul className="flex overflow-x-scroll overflow-y-visible space-x-4 px-4 md:px-6 py-4 no-scrollbar relative">
        {movies.map((movie: Movie) => (
            <li key={movie.id} className="my-4">
                {/* <h4>{movie.title}</h4> */}
                <MovieCard movie={movie}/>
                {/* <p>{movie.overview}</p> */}
            </li>
        ))}
      </ul>
    </div>
  )
}

export default MovieList
