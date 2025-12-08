import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import SingleBook from "./SingleBook";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    Link: ({ children }) => <div>{children}</div>,  
    useNavigate: () => vi.fn(),                     
  };
});

describe("Cambio di stile quando un libro viene selezionato", () => {
  it("applica la classe active-card quando cliccato", () => {
    const fakeBook = {
      asin: "12345",
      title: "Test Book",
      img: "",
      price: 10,
      category: "fantasy"
    };

    const mockSetSelected = vi.fn();

    const { rerender } = render(
      <MemoryRouter>
        <SingleBook
          book={fakeBook}
          selected={null}
          setSelected={mockSetSelected}
          clickable={true}
        />
      </MemoryRouter>
    );

    const card = screen.getByTestId("book-inner-card");

    expect(card.classList.contains("card-selected")).toBe(false);

    fireEvent.click(card);

    expect(mockSetSelected).toHaveBeenCalledWith("12345");

    rerender(
      <MemoryRouter>
        <SingleBook
          book={fakeBook}
          selected="12345"
          setSelected={mockSetSelected}
          clickable={true}
        />
      </MemoryRouter>
    );

    const updated = screen.getByTestId("book-inner-card");

    expect(updated.classList.contains("card-selected")).toBe(true);
  });
});
