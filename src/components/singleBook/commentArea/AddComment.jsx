const AddComment = ({ newComment, setNewComment, newRate, setNewRate, handleSubmit }) => {
  return (
    <div className="mt-3">

      <select
        className="form-select mb-2"
        value={newRate}
        onChange={(e) => setNewRate(e.target.value)}
      >
        <option value="">Vota il libro...</option>
        <option value="1">⭐ 1</option>
        <option value="2">⭐⭐ 2</option>
        <option value="3">⭐⭐⭐ 3</option>
        <option value="4">⭐⭐⭐⭐ 4</option>
        <option value="5">⭐⭐⭐⭐⭐ 5</option>
      </select>

      <textarea
        className="form-control"
        rows="3"
        placeholder="Scrivi una recensione…"
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
      />


      <button
        className="btn btn-primary mt-2"
        onClick={handleSubmit}
      >
        Invia recensione
      </button>
    </div>
  );
};

export default AddComment;
