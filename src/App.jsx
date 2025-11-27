import MyNav from './components/navbar/MyNav'
import Books from './components/books/Book'
import Footer from './components/footer/Footer'
import './components/footer/footer.css'
import Welcome from "./components/allert/Welcome";

import { BooksContext } from "./context/BooksContext";
import { BooksProvider } from "./context/BooksContext";
import { useContext } from "react";

const App = () => {

  return (
    <BooksProvider>
      <AppContent />
    </BooksProvider>
  );
};

export default App;


const AppContent = () => {
  const { theme, books, loading, error } = useContext(BooksContext);

  return (
    <div className={theme}>
      <MyNav />
      <Welcome />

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
    </div>
  );
};

