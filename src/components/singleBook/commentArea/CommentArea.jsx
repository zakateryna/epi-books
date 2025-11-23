import { useEffect, useState } from "react";
import CommentList from "./CommentList";
import AddComment from "./AddComment";

const CommentArea = ({ book }) => {
  const [comments, setComments] = useState([]);       
  const [loading, setLoading] = useState(false);      
  const [error, setError] = useState("");             
  const [newComment, setNewComment] = useState("");   
  const [newRate, setNewRate] = useState("");         

  const TOKEN =
    "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTAzNDNlNTQ3YmY1ZTAwMTUxYzk1MGYiLCJpYXQiOjE3NjM5MjA1NDQsImV4cCI6MTc2NTEzMDE0NH0.GvwvHDS6k6jOCmLMeA8W_MM0R1FG63YE2_xDHIgrXoQ";


  // --------------------------------
  //              DELETE
  // --------------------------------
  const handleDelete = async (commentId) => {
    try {
      const response = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${commentId}`,
        {
          method: "DELETE",
          headers: { Authorization: TOKEN },
        }
      );

      if (!response.ok) throw new Error("Errore durante l'eliminazione");

      setComments(prev => prev.filter(c => c._id !== commentId));

    } catch (error) {
      setError(error.message);
    }
  };


  // --------------------------------
  //              PUT (UPDATE)
  // --------------------------------
  const handleUpdate = async (commentId, updatedText, updatedRate) => {
    try {
      const response = await fetch(
        `https://striveschool-api.herokuapp.com/api/comments/${commentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: TOKEN,
          },
          body: JSON.stringify({
            comment: updatedText,
            rate: updatedRate,
            elementId: book.asin 
          }),
        }
      );

      if (!response.ok) throw new Error("Errore durante la modifica");

      const updatedComment = await response.json();

      setComments(prev =>
        prev.map(c => (c._id === commentId ? updatedComment : c))
      );

    } catch (error) {
      setError(error.message);
    }
  };


  // --------------------------------
  //              GET
  // --------------------------------
  useEffect(() => {
    if (!book) return;

    const fetchComments = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://striveschool-api.herokuapp.com/api/books/${book.asin}/comments/`,
          {
            headers: { Authorization: TOKEN }
          }
        );

        if (!response.ok)
          throw new Error("Errore nel caricamento dei commenti");

        const data = await response.json();
        setComments(data);

      } catch (error) {
        setError(error.message);

      } finally {
        setLoading(false);
      }
    };

    fetchComments();

  }, [book]);


  // --------------------------------
  //              POST
  // --------------------------------
  const handleSubmit = async () => {
    if (!newComment.trim() || !newRate) return;

    const commentObj = {
      comment: newComment,
      rate: newRate,
      elementId: book.asin 
    };

    try {
      const response = await fetch(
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

      if (!response.ok) throw new Error("Errore nell'invio del commento");

      const savedComment = await response.json();

      setComments(prev => [...prev, savedComment]); 
      setNewComment("");
      setNewRate("");

    } catch (error) {
      setError(error.message);
    }
  };


  // --------------------------------
  //            RENDER
  // --------------------------------
  return (
    <div className="comment-area p-3 mt-3 border rounded bg-light">
      <h5>Recensioni per "{book.title}"</h5>

      {loading && <p>Caricamento recensioni…</p>}
      {error && <p className="text-danger">{error}</p>}
      {!loading && !error && comments.length === 0 && (
        <p>Nessuna recensione presente.</p>
      )}

      <CommentList
        comments={comments}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <AddComment
        newComment={newComment}
        setNewComment={setNewComment}
        newRate={newRate}
        setNewRate={setNewRate}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default CommentArea;
