import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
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
        <Card.Img
          variant="top"
          src={book.img}
          style={{ height: "250px", objectFit: "cover" }}
        />

        <Card.Body className="card-body-flex">
          <Card.Title className="card-title-limit">{book.title}</Card.Title>
          <Card.Text>{book.category}</Card.Text>
          <Card.Text>{book.price} €</Card.Text>

          <Button variant="none" className="bookmark-btn mt-auto">
            Apri
          </Button>
        </Card.Body>
      </Card>

      {isSelected && <CommentArea book={book} />}
    </div>
  );
};

export default SingleBook;
