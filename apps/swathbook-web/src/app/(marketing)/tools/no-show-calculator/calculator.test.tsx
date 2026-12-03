import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { NoShowCalculator } from "./calculator";

describe("NoShowCalculator", () => {
  it("explains when a value is capped by the estimate", async () => {
    const user = userEvent.setup();
    render(<NoShowCalculator />);

    const jobsPerWeek = screen.getByRole("spinbutton", { name: "Jobs per week" });
    await user.clear(jobsPerWeek);
    await user.type(jobsPerWeek, "600");

    expect(jobsPerWeek).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("The estimate uses 500; enter a value from 0 to 500.");
  });
});
