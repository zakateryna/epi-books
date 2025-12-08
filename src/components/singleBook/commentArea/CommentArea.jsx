import { useEffect, useState, useContext } from "react";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import { BooksContext } from "../../../context/BooksContext";

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([]);

  const [newComment, setNewComment] = useState("");
  const [newRate, setNewRate] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { theme, books } = useContext(BooksContext);
  const selectedBook = books.find((b) => b.asin === asin);

const TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTAzNDNlNTQ3YmY1ZTAwMTUxYzk1MGYiLCJpYXQiOjE3NjUyMDc5NTQsImV4cCI6MTc2NjQxNzU1NH0.qrHcZTJaBE8LiAaWmnSHAtz-dVhIAO_HLBgJqHblejA";

  useEffect(() => {
    if (!asin) return;

    const fetchComments = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://striveschool-api.herokuapp.com/api/comments/${asin}`,
          { headers: { Authorization: TOKEN } }
        );

        if (!response.ok) throw new Error("Error loading comments");

        const data = await response.json();
        setComments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [asin]);

  const handleSubmit = async () => {
    const commentObj = {
      comment: newComment,
      rate: newRate,
      elementId: asin,
      author: newEmail,
    };

    try {
      const res = await fetch(
        "https://striveschool-api.herokuapp.com/api/comments/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: TOKEN,
          },
          body: JSON.stringify(commentObj),
        }
      );

      if (!res.ok) throw new Error("Error sending comment");

      const refreshed = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${asin}`,
        { headers: { Authorization: TOKEN } }
      ).then((r) => r.json());

      setComments(refreshed);

      setNewComment("");
      setNewRate("");
      setNewEmail("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      const res = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${commentId}`,
        {
          method: "DELETE",
          headers: { Authorization: TOKEN },
        }
      );

      if (!res.ok) throw new Error("Error deleting comment");

      const refreshed = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${asin}`,
        { headers: { Authorization: TOKEN } }
      ).then((r) => r.json());

      setComments(refreshed);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (commentId, newText, newRate) => {
    try {
      const res = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${commentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: TOKEN,
          },
          body: JSON.stringify({
            comment: newText,
            rate: newRate,
          }),
        }
      );

      if (!res.ok) throw new Error("Error updating comment");

      const refreshed = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${asin}`,
        { headers: { Authorization: TOKEN } }
      ).then((r) => r.json());

      setComments(refreshed);
    } catch (err) {
      setError(err.message);
    }
  };

  if (!asin) {
    return <p className="select-hint">Select a book to view comments</p>;
  }

  return (
    <div
      className={
        theme === "chalkboard"
          ? "comment-area-light p-3 mt-3 border rounded"
          : "comment-area-dark p-3 mt-3 border rounded"
      }
    >
      <span className="fw-bold">{selectedBook?.title}</span>

      {loading && <p>Loading…</p>}
      {error && <p className="text-danger">{error}</p>}

      <CommentList
        comments={comments}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <AddComment
        asin={asin}
        newComment={newComment}
        setNewComment={setNewComment}
        newRate={newRate}
        setNewRate={setNewRate}
        newEmail={newEmail}
        setNewEmail={setNewEmail}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default CommentArea;
