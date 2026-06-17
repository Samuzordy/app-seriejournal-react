import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";
import { describe, it, expect } from "vitest";

describe("Página Home", () => {
  it("deve exibir o título da página", () => {
    render(<Home />);

    expect(
      screen.getByText("Página Inicial")
    ).toBeInTheDocument();
  });
});