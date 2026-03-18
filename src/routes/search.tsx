import { createFileRoute } from '@tanstack/react-router'
import MOCK_DATA from '../data/mockdata.json'
import MovieCard from '../components/MovieCard'
export const Route = createFileRoute('/search')({
  component: searchComponent,
})

function searchComponent() {
  const results = MOCK_DATA.results
  return (
    <div>
      {results.length > 0 ? 
        <div className='p-6 flex flex-row flex-wrap items-center justify-items-center gap-6'>
          {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie}/>
          ))}
        </div>
        : <p>ud</p>
      }
    </div>
  )
}