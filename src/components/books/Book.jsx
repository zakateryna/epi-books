import SingleBook from "../singleBook/SingleBook";

const Books = ({ books, selected, setSelected }) => {
  return (
    <div className="container">
      <div className="row">
        {books.map((book, index) => (
          <SingleBook
            key={`${book.category}-${book.asin}-${index}`}
            book={book}
            selected={selected}
            setSelected={setSelected}
            clickable={!!setSelected}
          />
        ))}
      </div>
    </div>
  );
};

export default Books;
