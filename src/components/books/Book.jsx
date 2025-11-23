import React from "react";
import SingleBook from "../singleBook/SingleBook";

const Books = ({ books }) => {
    return (
        <div className='container'>
            <div className='row'>
                {books.map((book, index) => (
                    <SingleBook
                        key={`single-book-${book.asin}-${index}`}
                        book={book}
                    />
                ))}
            </div>
        </div>
    )
}
export default Books;
