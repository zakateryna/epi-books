import { useContext } from "react";
import { BooksContext } from "../context/BooksContext";
import Books from "../components/books/Book";
import Welcome from "../components/alert/Welcome";

const Homepage = () => {
  const { books } = useContext(BooksContext);

  return (
    <>
      <Welcome />

      <div className="row mt-4">
        <div className="col-md-12">
          <Books
            books={books}
            selected={null}
            setSelected={null}   
          />
        </div>
      </div>
    </>
  );
};

export default Homepage;
