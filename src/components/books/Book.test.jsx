// Books.test.jsx
import { render, screen } from "@testing-library/react";
import Books from "./Book.jsx";
import { MemoryRouter } from "react-router-dom";

import horrorBooks from "../../books/horror.json";

describe("Books component", () => {
  it("renderizza tante card quanti sono i libri nel JSON", () => {
    render(
      <MemoryRouter>
        <Books books={horrorBooks} selected={null} setSelected={() => {}} />
      </MemoryRouter>
    );

    const cards = screen.getAllByTestId("book-card");

    expect(cards).toHaveLength(horrorBooks.length);
  });
});
