import { createFileRoute } from '@tanstack/react-router'
import MovieCard from '../components/MovieCard'
import useSearchStore from '../store/searchStore'

export const Route = createFileRoute('/search')({
  component: searchComponent,
})

function searchComponent() {
  const {movie} = Route.useSearch()
  console.log('Search query:', movie);

  const results = useSearchStore(state => state.results)
console.log('Search results from store:', results);

  return (
    <div>
      {results.length > 0 ? 
        <div className='p-6 flex flex-row flex-wrap items-center justify-items-center gap-6'>
          {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie}/>
          ))}
        </div>
        :<p className='text-white'>Not Data Found</p>
      }
    </div>
  )
}