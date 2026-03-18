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
      <div className='min-h-screen  text-foreground transition-colors duration-300'>
        {/* <Header/> */}
          <Hero/>
          <Tranding/>
      </div>
    </main>
  )
}

export default App
