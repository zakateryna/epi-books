import Card from "react-bootstrap/Card";
import { Link, useNavigate } from "react-router-dom";

const SingleBook = ({ book, selected, setSelected, clickable }) => {
  const isActive = selected === book.asin;
  const navigate = useNavigate();

  return (
    <div
      data-testid="book-card"
      className="col-12 col-sm-6 col-md-4 mb-4"
    >
      <Link
        to={`/book/${book.asin}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <Card
          data-testid="book-inner-card"
          className={isActive ? "card-selected fixed-card" : "fixed-card"}
          style={{ cursor: clickable ? "pointer" : "default" }}
          onClick={(e) => {
            if (!clickable) return;
            setSelected(book.asin);
          }}
        >
          <div
            className="bookmark-tag"
            onClick={(e) => {
              e.preventDefault();    
              e.stopPropagation();   
              navigate(`/details/${book.asin}`);
            }}
            style={{ cursor: "pointer" }}
          >
            Click
          </div>

          <div className="book-img-wrapper">
            <Card.Img
              variant="top"
              src={book.img}
              className="book-img"
            />
          </div>

          <Card.Body className="card-body-flex">
            <Card.Title className="fw-bold card-title-limit">
              {book.title}
            </Card.Title>

            <Card.Text className="id-book">ID: {book.asin}</Card.Text>

            <Card.Text>{book.category}</Card.Text>

            <Card.Text className="fw-bold">{book.price} €</Card.Text>
          </Card.Body>
        </Card>
      </Link>
    </div>
  );
};

export default SingleBook;
