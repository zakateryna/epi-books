import MyNav from './components/navbar/MyNav'
import SearchBar from './components/searchBar/SearchBar'
import Books from './components/books/Book'
import Footer from './components/footer/Footer'
import './components/footer/footer.css'
import Welcome from "./components/allert/Welcome";

import { useState, useEffect, useRef } from 'react'
import FantasyBooks from './books/fantasy.json'
import HorrorBooks from './books/horror.json'
import RomanceBooks from './books/romance.json'


const App = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const originalBooks = useRef([])

  useEffect(() => {
    try {
      setTimeout(() => {
        const allBooks = [...FantasyBooks, ...HorrorBooks, ...RomanceBooks]
        originalBooks.current = allBooks
        setBooks(allBooks)
        setLoading(false)
      }, 800)

    } catch (err) {
      setError('Errore nel caricamento dei libri.')
      setLoading(false)
    }
  }, [])

  return (
    <>

      <MyNav />
      <Welcome />
      <SearchBar
        books={books}
        setBooks={setBooks}
        originalBooks={originalBooks.current}
      />

      {loading && (
        <div className="text-center py-5 fs-4">
          Caricamento in corso...
        </div>
      )}

      {error && (
        <div className="text-center py-5 text-danger fs-5">
          {error}
        </div>
      )}

      {!loading && !error && <Books books={books} />}


      <Footer />

    </>
  )
}

export default App
