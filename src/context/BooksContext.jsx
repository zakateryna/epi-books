import { createContext, useState, useEffect, useRef } from "react";

export const BooksContext = createContext();

export const BooksProvider = ({ children }) => {


  const [theme, setTheme] = useState("chalkboard");
  const toggleTheme = () => {
    setTheme(prev =>
      prev === "chalkboard" ? "libraryDark" : "chalkboard"
    );
  };


  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const originalBooks = useRef([]);

  useEffect(() => {
    import("../books/fantasy.json").then(({ default: Fantasy }) =>
      import("../books/horror.json").then(({ default: Horror }) =>
        import("../books/romance.json").then(({ default: Romance }) => {
          
          const allBooks = [...Fantasy, ...Horror, ...Romance];
          originalBooks.current = allBooks;
          setBooks(allBooks);
          setLoading(false);
        })
      )
    ).catch(() => {
      setError("Errore nel caricamento dei libri.");
      setLoading(false);
    });
  }, []);

  return (
    <BooksContext.Provider value={{
      theme,
      toggleTheme,
      books,
      setBooks,
      originalBooks: originalBooks.current,
      loading,
      error
    }}>
      {children}
    </BooksContext.Provider>
  );
};
