const AddComment = ({
  asin,
  newComment,
  setNewComment,
  newRate,
  setNewRate,
  newEmail,
  setNewEmail,
  handleSubmit,
}) => {
  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit(); 
  };

  return (
    <form onSubmit={onSubmit} className="mt-3">

      <div className="mb-3">
        <label className="form-label fw-bold">Email</label>
        <input
          type="email"
          className="form-control"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          placeholder="Your email..."
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Rate</label>
        <select
          className="form-select"
          value={newRate}
          onChange={(e) => setNewRate(e.target.value)}
          required
        >
          <option value="">Choose your rate</option>
          <option value="1">⭐ 1</option>
          <option value="2">⭐ 2</option>
          <option value="3">⭐ 3</option>
          <option value="4">⭐ 4</option>
          <option value="5">⭐ 5</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Write a comment</label>
        <textarea
          className="form-control"
          rows={3}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write your comment..."
          required
        ></textarea>
      </div>

      <input type="hidden" name="elementId" value={asin} />

      <button type="submit" className="btn-send w-100 mt-2">
        Send
      </button>
    </form>
  );
};

export default AddComment;
