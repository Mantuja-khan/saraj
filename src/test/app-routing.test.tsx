import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import App from "@/App";

describe("App routing", () => {
  it("renders the home page correctly with React Router DOM", async () => {
    const { container, getByTestId } = render(<App />);
    const h1 = container.querySelector("h1");
    expect(h1).not.toBeNull();
    expect(h1?.textContent).toContain("Help The Needy");

    const counter = getByTestId("visitor-counter");
    await waitFor(() => {
      expect(counter.textContent).toContain("Total Visitors:");
      expect(counter.textContent).not.toContain("...");
    });
  });
});
