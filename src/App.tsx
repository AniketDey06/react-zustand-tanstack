import './App.css'
import Hero from './components/Hero'
import Tranding from './components/Tranding'
import { usePopulerMovies } from './lib/usePopulerMovies'


function App() {

  const {movies, error, loading} = usePopulerMovies()

  if(loading) return <div className='text-white'>Loading...</div>
  if(error) return <div className='text-white'>error...</div>
  if(!movies) return <div className='text-white'>No movies found...</div>

  return (
    <main>
      <div className='min-h-screen  text-foreground transition-colors duration-300'>
        {/* <Header/> */}
          <Hero/>
          <Tranding movies={movies} />
      </div>
    </main>
  )
}

export default App
