import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, expect, it, vi } from "vitest";
import Carousel from "./Carousel";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("steps, adds up quick presses, loops both ways and announces the slide", () => {
  vi.useFakeTimers();
  render(
    <Carousel label="Customer feedback">
      <p>A</p>
      <p>B</p>
      <p>C</p>
    </Carousel>,
  );
  const track = screen.getByRole("group", { name: "Slides" });
  Object.defineProperty(track, "clientWidth", { value: 300 });
  const scrollTo = vi.fn();
  track.scrollTo = scrollTo;
  const press = (name: RegExp) =>
    fireEvent.click(screen.getByRole("button", { name }));

  press(/next/i);
  press(/next/i);
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 600 });
  expect(screen.getByRole("status")).toBeEmptyDOMElement();

  track.scrollLeft = 600;
  fireEvent.scroll(track);
  act(() => vi.advanceTimersByTime(200));
  expect(screen.getByRole("status")).toHaveTextContent("Slide 3 of 3");

  press(/next/i);
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 0 });
  press(/previous/i);
  expect(scrollTo).toHaveBeenLastCalledWith({ left: 600 });
});
