import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import "./style.css";
import CommentArea from "./commentArea/CommentArea";

const SingleBook = ({ book }) => {

  const [isSelected, setIsSelected] = useState(false);

  return (
    <div className="col-12 col-md-4 col-lg-3 mb-4">
      <Card
        onClick={() => setIsSelected(!isSelected)}
        className={isSelected ? "card-selected fixed-card" : "fixed-card"}
        style={{ cursor: "pointer" }}
      >

        <div
          className="bookmark-tag"
          onClick={() => setIsSelected(!isSelected)}
        >
          Apri
        </div>

        <div className="book-img-wrapper">
          <Card.Img
            variant="top"
            src={book.img}
            className="book-img"
          />
        </div>

        <Card.Body className="card-body-flex">
          <Card.Title className="card-title-limit fw-bold">{book.title}</Card.Title>

          <Card.Text className="asin-tag">
            id: {book.asin}
          </Card.Text>

          <Card.Text>{book.category}</Card.Text>

          <Card.Text className="fw-bold">{book.price} €</Card.Text>

        </Card.Body>
      </Card>



      {isSelected && <CommentArea book={book} />}
    </div>
  );
};

export default SingleBook;
