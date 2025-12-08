// SingleBook.test.jsx
import { render, screen } from "@testing-library/react";
import SingleBook from "./SingleBook";
import { vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe("SingleBook component", () => {
  test("mostra correttamente il titolo del libro", () => {
    const fakeBook = {
      asin: "12345",
      title: "Test Book",
      img: "https://example.com/image.jpg",
      price: 12.99,
      category: "fantasy",
    };

    render(
      <MemoryRouter>
        <SingleBook
          book={fakeBook}
          selected={null}
          setSelected={vi.fn()}
          clickable={true}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Test Book")).toBeInTheDocument();
  });
});
