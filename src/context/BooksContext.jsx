import { createContext, useState } from "react";
import FantasyBooks from "../books/fantasy.json";
import HorrorBooks from "../books/horror.json";

export const BooksContext = createContext();

export const BooksProvider = ({ children }) => {
  const [theme, setTheme] = useState("chalkboard");

  const originalBooks = [...FantasyBooks, ...HorrorBooks];

  const [books, setBooks] = useState(originalBooks);

  const [selected, setSelected] = useState(null);

  const toggleTheme = () => {
    setTheme(prev =>
      prev === "chalkboard" ? "libraryDark" : "chalkboard"
    );
  };

  return (
    <BooksContext.Provider
      value={{
        books,
        setBooks,
        originalBooks,
        selected,
        setSelected,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
};
