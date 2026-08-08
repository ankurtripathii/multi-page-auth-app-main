import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter Component", () => {
  test("renders initial count of 0", () => {
    render(<Counter />);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
  });

  test("increments the count", () => {
    render(<Counter />);
    fireEvent.click(screen.getByText("Increment"));
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();
  });

  test("decrements the count", () => {
    render(<Counter />);
    fireEvent.click(screen.getByText("Increment"));
    fireEvent.click(screen.getByText("Decrement"));
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
  });

  test("does not go below 0", () => {
    render(<Counter />);
    fireEvent.click(screen.getByText("Decrement"));
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
  });

  test("respects max limit", () => {
    render(<Counter max={2} />);
    fireEvent.click(screen.getByText("Increment"));
    fireEvent.click(screen.getByText("Increment"));
    expect(screen.getByText("Increment")).toBeDisabled();
  });
});