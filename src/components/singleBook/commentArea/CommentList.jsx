import SingleComment from "./SingleComment";

const CommentList = ({ comments, handleDelete, handleUpdate }) => {
  return (
    <div className="mt-3">
      {comments.map((c) => (
        <SingleComment
          key={c._id}
          comment={c}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      ))}
    </div>
  );
};

export default CommentList;
