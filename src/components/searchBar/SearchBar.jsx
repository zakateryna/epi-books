import { useContext, useState } from "react";
import { BooksContext } from "../../context/BooksContext";

const SearchBar = () => {
  const { originalBooks, setBooks } = useContext(BooksContext);

  const [query, setQuery] = useState("");
  const [noResults, setNoResults] = useState(false);

  const onChangeQuery = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value === "") {
      setBooks(originalBooks);
      setNoResults(false);
    }
  };

  const onSearchBook = () => {
    const q = query.toLowerCase().trim();

    const filtered = originalBooks.filter((book) =>
      book.title.toLowerCase().includes(q)
    );

    setBooks(filtered);
    setNoResults(filtered.length === 0);
  };

  return (
    <div className="searchbar-container d-flex gap-2">
      <input
        onChange={onChangeQuery}
        placeholder="Cerca libro..."
        className="form-control"
        type="text"
        value={query}
      />

      <button onClick={onSearchBook} className="btn search-btn">
        Cerca
      </button>

      {noResults && (
        <p className="text-danger fs-6 mt-2">
          Nessun libro trovato con: “{query}”
        </p>
      )}
    </div>
  );
};

export default SearchBar;
