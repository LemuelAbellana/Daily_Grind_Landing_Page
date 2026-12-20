import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { services } from "@/data/services";
import ServiceRow from "./ServiceRow";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />,
}));

// jsdom has no showModal/close: mimic them with the `open` attribute.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});

afterEach(cleanup);

describe("ServiceRow", () => {
  it("opens a modal with the name and photo", () => {
    const service = services.find((s) => s.photo)!;
    render(<ServiceRow service={service} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /View/ }));
    const dialog = screen.getByRole("dialog", { name: service.name });
    expect(dialog).toBeVisible();
    expect(screen.getByRole("img", { name: service.photo!.alt })).toBeVisible();
    expect(screen.getByRole("link", { name: /directions/i })).toBeVisible();
  });

  it("shows no photo for Kids Cut", () => {
    const kids = services.find((s) => !s.photo)!;
    render(<ServiceRow service={kids} />);
    fireEvent.click(screen.getByRole("button", { name: /View/ }));
    expect(screen.getByRole("dialog", { name: kids.name })).toBeVisible();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
