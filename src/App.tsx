import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import MovieCard from './components/MovieCard'
import Tranding from './components/Tranding'
import useSearchStore from './store/searchStore'

function App() {
  const results = useSearchStore(state => state.results)
  console.log('Search result:', results)
  return (
    <main>
      <div className='min-h-screen bg-background text-foreground transition-colors duration-300'>
        <Header/>
        {results.length > 0 ? 
          <div className='p-6 flex flex-row flex-wrap items-center justify-items-center gap-6'>
            {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie}/>
            ))}
          </div>
          :
          <>
            <Hero/>
            <Tranding/>
          </>
        }
      </div>
    </main>
  )
}

export default App
