import { useState } from "react";

const SingleComment = ({ comment, handleDelete, handleUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.comment);
  const [editRate, setEditRate] = useState(comment.rate);

  return (
    <div className="single-comment p-2 mb-2 border rounded">

      {isEditing ? (
        <>
          <textarea
            className="form-control mb-2"
            rows={2}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <select
            className="form-select mb-2"
            value={editRate}
            onChange={(e) => setEditRate(e.target.value)}
          >
            <option value="1">⭐ 1</option>
            <option value="2">⭐ 2</option>
            <option value="3">⭐ 3</option>
            <option value="4">⭐ 4</option>
            <option value="5">⭐ 5</option>
          </select>

          <button
            className="btn btn-success btn-sm me-2"
            onClick={() => {
              handleUpdate(comment._id, editText, editRate);
              setIsEditing(false);
            }}
          >
            Save
          </button>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setEditText(comment.comment);
              setEditRate(comment.rate);
              setIsEditing(false);
            }}
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <strong>{comment.author || "Anonymous"}:</strong>
          <p className="m-0">{comment.comment}</p>
          <p className="text-warning">Rate: {comment.rate} ⭐</p>

          <button
            className="btn btn-sm btn-outline-primary me-2"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>

          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => handleDelete(comment._id)}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
};

export default SingleComment;
