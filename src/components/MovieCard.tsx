import { 
  Card,
} from "./ui/card"

const TMDB_IMAGES_ASSET_URL = "https://image.tmdb.org/t/p/w500/";

const MovieCard = ({movie}) => {
  return (
      <Card className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lx  outline-blue-200 p-0 border-0 w-[7rem] h-[9.8rem]">
        <img src={movie?.poster_path ? TMDB_IMAGES_ASSET_URL + movie?.poster_path : <p>no img</p> } alt="" 
          className="w-full h-full object-cover object-center group-hover:brightness-75 transition-all duration-300"
        />
      </Card>
  )
}

export default MovieCard
