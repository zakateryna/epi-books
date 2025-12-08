
import { render, screen } from "@testing-library/react";
import Welcome from "./Welcome";

describe("Welcome component", () => {
  it("si monta correttamente e mostra titolo e alert", () => {
    render(<Welcome />);

    const heading = screen.getByRole("heading", {
      name: /welcome to epi-books/i,
      level: 1,
    });
    expect(heading).toBeInTheDocument();

   
    expect(
      screen.getByText(/your academic library — begin by selecting a book/i)
    ).toBeInTheDocument();
  });
});
