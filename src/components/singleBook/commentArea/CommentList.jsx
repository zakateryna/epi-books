import SingleComment from "./SingleComment";

const CommentList = ({ comments, handleDelete, handleUpdate }) => {
  return (
    <div className="mt-3">
      {comments.map(comment => (
        <SingleComment
          key={comment._id}
          comment={comment}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      ))}
    </div>
  );
};

export default CommentList;
