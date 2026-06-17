import { render, screen } from "@testing-library/react";
import Sobre from "../pages/Sobre";
import { describe, it, expect } from "vitest";

describe("Página Sobre", () => {
  it("deve exibir o título Sobre", () => {
    render(<Sobre />);

    expect(
      screen.getByText("Sobre")
    ).toBeInTheDocument();
  });
});