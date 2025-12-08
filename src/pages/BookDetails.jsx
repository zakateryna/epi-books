import { useParams } from "react-router-dom";
import { useContext } from "react";
import { BooksContext } from "../context/BooksContext";
import CommentArea from "../components/singleBook/commentArea/CommentArea";

const BookDetails = () => {
  const { asin } = useParams();
  const { books } = useContext(BooksContext);

  const book = books.find((b) => b.asin === asin);

  if (!book) {
    return (
      <div className="container py-4">
        <h2>Book not found</h2>
      </div>
    );
  }

  return (
    <div className="container py-4">

      <h2 className="fw-bold mb-4">{book.title}</h2>

      <div className="row">
        
        <div className="col-12 col-md-4 mb-4">
          <img
            src={book.img}
            alt={book.title}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-12 col-md-8">
          <p className="fs-5"><strong>ASIN:</strong> {book.asin}</p>
          <p className="fs-5"><strong>Category:</strong> {book.category}</p>
          <p className="fs-4 fw-bold text-success">{book.price} €</p>

          <p className="mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed elementum purus sed 
            leo ultrices dictum. Vestibulum sit amet sem a mauris lobortis iaculis. Donec 
            nec velit in erat malesuada faucibus. Integer ac congue massa. Suspendisse vel 
            nibh id nunc faucibus gravida. Pellentesque egestas, ligula at tristique tempus, 
            sem metus sollicitudin arcu, in luctus neque dolor sit amet mi.
          </p>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="fw-bold mb-3">Comments</h3>

        <CommentArea asin={asin} />
      </div>

    </div>
  );
};

export default BookDetails;
