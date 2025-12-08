import { useContext, useState } from "react";
import { BooksContext } from "../../context/BooksContext";

const SearchBar = ({ resetSelected, onSearchError }) => {
  const { originalBooks, setBooks } = useContext(BooksContext);

  const [query, setQuery] = useState("");

  const onSearchBook = () => {
    const q = query.toLowerCase().trim();

    if (!q) {
      setBooks(originalBooks);
      resetSelected?.();
      onSearchError?.(false, "");
      return;
    }

    const filtered = originalBooks.filter((book) =>
      book.title.toLowerCase().includes(q)
    );

    setBooks(filtered);

    resetSelected?.();
    onSearchError?.(filtered.length === 0, q);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearchBook();
    }
  };

  return (
    <div className="searchbar-wrapper">
      <div className="searchbar-container">

        <input
          data-testid="nav-search"
          placeholder="Search book..."
          className="form-control search-input"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearchError?.(false, "");
          }}
          onKeyDown={handleKeyDown}
        />

        <button
          onClick={onSearchBook}
          className="btn search-btn"
        >
          Search
        </button>

      </div>
    </div>
  );
};

export default SearchBar;
