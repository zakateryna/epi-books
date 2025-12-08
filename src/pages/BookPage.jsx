import { useParams } from "react-router-dom";
import { useState, useContext } from "react";
import { BooksContext } from "../context/BooksContext";
import Books from "../components/books/Book";
import CommentArea from "../components/singleBook/commentArea/CommentArea";

const BookPage = () => {
  const { asin } = useParams();
  const { books } = useContext(BooksContext);

  const [selected, setSelected] = useState(asin);

  return (
    <>
      <div className="row mt-4">

        <div className="col-md-8">
          <Books
            books={books}
            selected={selected}
            setSelected={setSelected}
          />
        </div>

        <div className="col-md-4">

          {!selected ? (
            <p className="select-hint">
              Select a book to view comments
            </p>
          ) : (
            <CommentArea asin={selected} />
          )}

        </div>

      </div>
    </>
  );
};

export default BookPage;
