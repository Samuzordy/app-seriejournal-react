import { render, screen } from "@testing-library/react";
import NavBar from "../components/NavBar/NavBar";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

describe("Navbar", () => {
  it("deve exibir o link Home", () => {
    render(
      <BrowserRouter>
        <NavBar />
      </BrowserRouter>
    );

    expect(
      screen.getByText("Home")
    ).toBeInTheDocument();
  });
});