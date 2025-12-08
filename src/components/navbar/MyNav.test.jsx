import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { BooksContext } from "../../context/BooksContext";
import MyNav from "./MyNav";
import Books from "../books/Book";

import fantasy from "../../books/fantasy.json";
import horror from "../../books/horror.json";

const allBooks = [...fantasy, ...horror];

describe("Filtraggio tramite SearchBar nella Navbar", () => {
  it("filtra correttamente i libri quando si scrive e si clicca Search", () => {

    let currentBooks = allBooks;

    let rerenderUI;

    const mockContext = {
      theme: "chalkboard",
      toggleTheme: () => {},
      originalBooks: allBooks,

      get books() {
        return currentBooks;
      },

      setBooks: (newBooks) => {
        currentBooks = newBooks;
        rerenderUI();
      },

      selected: null,
      setSelected: () => {}
    };

    const { rerender } = render(
      <MemoryRouter>
        <BooksContext.Provider value={mockContext}>
          <MyNav resetSelected={() => {}} onSearchError={() => {}} />
          <Books books={mockContext.books} />
        </BooksContext.Provider>
      </MemoryRouter>
    );

    rerenderUI = () =>
      rerender(
        <MemoryRouter>
          <BooksContext.Provider value={mockContext}>
            <MyNav resetSelected={() => {}} onSearchError={() => {}} />
            <Books books={mockContext.books} />
          </BooksContext.Provider>
        </MemoryRouter>
      );

    let cards = screen.getAllByTestId("book-card");
    expect(cards.length).toBe(allBooks.length);

    const input = screen.getByTestId("nav-search");
    fireEvent.change(input, { target: { value: "king" } });

    const searchButton = screen.getByRole("button", { name: /search/i });
    fireEvent.click(searchButton);

    cards = screen.getAllByTestId("book-card");

    expect(cards.length).toBeGreaterThan(0);
    expect(cards.length).toBeLessThan(allBooks.length);
  });
});
