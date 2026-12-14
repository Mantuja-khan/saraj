import { describe, expect, it, beforeEach } from "vitest";
import { render, waitFor } from "@testing-library/react";
import App from "@/App";
import { VisitorCounter, resetVisitorMemoryForTest } from "@/components/site/VisitorCounter";

describe("App routing", () => {
  beforeEach(() => {
    localStorage.clear();
    document.cookie = "saraj_unique_visitor_counted=; max-age=0; path=/";
    resetVisitorMemoryForTest();
  });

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

  it("counts the same browser only once across repeated visits/reopens", async () => {
    // First visit on this browser -> increments to 1
    const first = render(<VisitorCounter />);
    await waitFor(() => {
      expect(first.getByTestId("visitor-count-value").textContent).toBe("1");
    });
    first.unmount();

    // Simulate closing and reopening Chrome (memory resets, localStorage/cookie persist)
    resetVisitorMemoryForTest();

    // Second visit on same browser -> must stay 1 (not 2)
    const second = render(<VisitorCounter />);
    await waitFor(() => {
      expect(second.getByTestId("visitor-count-value").textContent).toBe("1");
    });
    second.unmount();
  });
});
