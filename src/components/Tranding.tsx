import MovieList from "./MovieList"

import MOVIE_DATA from "../data/mockdata.json"


const Tranding = () => {
  return (
    <div className="px-6 mt-6">
      <h3>Tranding</h3>
      {
        MOVIE_DATA?.results?.length > 0 ? (
          <MovieList movies={MOVIE_DATA.results}/>
        ) : (<p>no movies</p>)
      }
    </div>
  )
}

export default Tranding
