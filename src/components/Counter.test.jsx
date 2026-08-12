import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Counter from "./Counter";

describe("Counter", () => {
  test("renders initial count", () => {
    render(<Counter />);

    expect(
      screen.getByText("Counter: 0")
    ).toBeInTheDocument();
  });

  test("increments counter", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(
      screen.getByRole("button", {
        name: "Increment",
      })
    );

    expect(
      screen.getByText("Counter: 1")
    ).toBeInTheDocument();
  });

  test("decrements counter", async () => {
    const user = userEvent.setup();

    render(
      <Counter initialValue={1} />
    );

    await user.click(
      screen.getByRole("button", {
        name: "Decrement",
      })
    );

    expect(
      screen.getByText("Counter: 0")
    ).toBeInTheDocument();
  });

  test("does not go below minimum", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const decrementButton =
      screen.getByRole("button", {
        name: "Decrement",
      });

    expect(decrementButton).toBeDisabled();

    await user.click(decrementButton);

    expect(
      screen.getByText("Counter: 0")
    ).toBeInTheDocument();
  });

  test("does not exceed maximum", async () => {
    const user = userEvent.setup();

    render(
      <Counter max={2} />
    );

    const incrementButton =
      screen.getByRole("button", {
        name: "Increment",
      });

    await user.click(incrementButton);
    await user.click(incrementButton);

    expect(
      screen.getByText("Counter: 2")
    ).toBeInTheDocument();

    expect(incrementButton).toBeDisabled();
  });
});