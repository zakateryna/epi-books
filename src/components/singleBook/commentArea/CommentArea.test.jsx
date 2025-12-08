// CommentArea.test.jsx
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import CommentArea from "./CommentArea";
import { BooksContext } from "../../../context/BooksContext";
import { MemoryRouter } from "react-router-dom";

global.fetch = vi.fn(() =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        json: () => Promise.resolve([]), 
      });
    }, 0);
  })
);

describe("CommentArea component", () => {

  it("viene renderizzato correttamente e mostra Loading…", () => {
    
    const mockContext = {
      theme: "chalkboard",
      books: [
        { asin: "12345", title: "Mock Book", img: "", price: 10 },
      ],
    };

    render(
      <MemoryRouter>
        <BooksContext.Provider value={mockContext}>
          <CommentArea asin="12345" />
        </BooksContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText("Mock Book")).toBeInTheDocument();

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
