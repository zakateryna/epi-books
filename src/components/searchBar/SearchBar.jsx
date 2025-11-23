import { useState } from 'react'

const SearchBar = ({ setBooks, originalBooks }) => {
    const [query, setQuery] = useState('')
    const [noResults, setNoResults] = useState(false)

    const handleSearch = (value) => {
        const q = value.toLowerCase().trim()

        if (q === '') {
            setBooks(originalBooks)
            setNoResults(false)
            return
        }

        const filtered = originalBooks.filter(book =>
            book.title.toLowerCase().includes(q)
        )

        setBooks(filtered)
        setNoResults(filtered.length === 0)
    }

    const onChangeQuery = (e) => {
        const value = e.target.value
        setQuery(value)
        handleSearch(value)
    }

    const onSearchBook = () => {
        handleSearch(query)
    }

    return (
        <div className='container py-5'>
            <div className='row'>
                <div className='col'>
                    <div className='d-flex gap-2'>

                        <input
                            onChange={onChangeQuery}
                            placeholder='Cerca libro...'
                            className='form-control'
                            type='text'
                            value={query}
                        />

                        <button
                            onClick={onSearchBook}
                            className='btn search-btn'
                        >
                            Cerca
                        </button>

                    </div>

                    {noResults && (
                        <p className='text-danger mt-3 fs-5'>
                            Nessun libro trovato con “{query}”
                        </p>
                    )}
                </div>
            </div>
        </div>
    )

}
export default SearchBar
