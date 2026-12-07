import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "../src/components";
import { SoftwarePractice } from "../src/SoftwarePractice";
import { LearningLab } from "../src/LearningLab";
import { CurriculumPreview } from "../src/CurriculumPreview";
afterEach(cleanup);

describe("procedural software practice", () => {
  it("shows a worked example and fades support into guided practice", async () => {
    const user = userEvent.setup();
    render(<SoftwarePractice />);
    const category = screen.getByLabelText(
      "Request category",
    ) as HTMLSelectElement;
    const priority = screen.getByLabelText("Priority") as HTMLSelectElement;
    expect(category.value).toBe("Account access");
    expect(category.disabled).toBe(true);
    expect(priority.value).toBe("");
    await user.click(screen.getByRole("button", { name: "Show next step" }));
    expect(priority.value).toBe("Normal");
    await user.click(screen.getByRole("button", { name: "Show next step" }));
    expect(
      (screen.getByLabelText("Assign to") as HTMLSelectElement).value,
    ).toBe("Customer support");
    await user.click(screen.getByRole("button", { name: "Try with guidance" }));
    expect(category.value).toBe("");
    expect(category.disabled).toBe(false);
    expect(priority.disabled).toBe(true);
    await user.selectOptions(category, "Billing");
    await user.click(
      screen.getByRole("button", { name: "Check and continue" }),
    );
    expect(priority.disabled).toBe(true);
    expect(screen.getAllByText(/Choose Account access/).length).toBeGreaterThan(
      0,
    );
    await user.selectOptions(category, "Account access");
    await user.click(
      screen.getByRole("button", { name: "Check and continue" }),
    );
    expect(category.disabled).toBe(true);
    expect(priority.disabled).toBe(false);
    await user.selectOptions(priority, "Normal");
    await user.click(
      screen.getByRole("button", { name: "Check and continue" }),
    );
    await user.selectOptions(
      screen.getByLabelText("Assign to"),
      "Customer support",
    );
    await user.click(
      screen.getByRole("button", { name: "Finish guided practice" }),
    );
    expect(screen.getByText(/Guided practice complete/)).toBeTruthy();
    await user.click(
      screen.getByRole("button", { name: "Test independently" }),
    );
    expect(category.value).toBe("");
    expect(priority.disabled).toBe(false);
  });
  it("assesses the complete task, permits correction, and resets cleanly", async () => {
    const user = userEvent.setup();
    render(<SoftwarePractice />);
    await user.click(screen.getByRole("button", { name: "03 Test" }));
    await user.selectOptions(
      screen.getByLabelText("Request category"),
      "Billing",
    );
    await user.selectOptions(screen.getByLabelText("Priority"), "Normal");
    await user.selectOptions(screen.getByLabelText("Assign to"), "Sales");
    await user.click(screen.getByRole("button", { name: "Check request" }));
    expect(screen.getByText(/Review request category, assign to/)).toBeTruthy();
    expect(screen.queryByText(/3 of 3 fields correct/)).toBeNull();
    await user.selectOptions(
      screen.getByLabelText("Request category"),
      "Account access",
    );
    await user.selectOptions(
      screen.getByLabelText("Assign to"),
      "Customer support",
    );
    await user.click(screen.getByRole("button", { name: "Check request" }));
    expect(screen.getByText(/3 of 3 fields correct/)).toBeTruthy();
    expect(
      screen.getByText(
        /Request check complete: all three routing decisions are correct/,
      ),
    ).toBeTruthy();
    expect(
      (screen.getByLabelText("Request category") as HTMLSelectElement).disabled,
    ).toBe(true);
    await user.click(screen.getByRole("button", { name: "Start again" }));
    expect(
      screen
        .getByRole("button", { name: "01 Watch" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(screen.queryByText(/3 of 3 fields correct/)).toBeNull();
  });
});

describe("existing learning check", () => {
  it("locks an answer, reports a mixed score and restarts at zero", async () => {
    const user = userEvent.setup();
    render(<LearningLab />);
    await user.click(screen.getByRole("button", { name: "Try the activity" }));
    await user.click(
      screen.getByRole("button", { name: /A Record a tutorial/ }),
    );
    expect(
      (
        screen.getByRole("button", {
          name: /B Investigate/,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(screen.getByText(/Not quite/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Next question" }));
    await user.click(
      screen.getByRole("button", { name: /C Complete the certificate/ }),
    );
    await user.click(screen.getByRole("button", { name: "Next question" }));
    await user.click(
      screen.getByRole("button", { name: /A A realistic software/ }),
    );
    await user.click(screen.getByRole("button", { name: "See your result" }));
    expect(screen.getByText("2")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByLabelText("Question 1 of 3")).toBeTruthy();
    expect(
      (
        screen.getByRole("button", {
          name: /A Record a tutorial/,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(false);
  });
});

it("connects draft curriculum outcomes to visible evidence and assessment", async () => {
  const user = userEvent.setup();
  render(<CurriculumPreview />);
  await user.click(
    screen.getByRole("button", { name: /03 Review and present/ }),
  );
  expect(
    screen.getByText(/A revised asset and a short before-and-after reflection/),
  ).toBeTruthy();
  expect(
    screen
      .getByRole("link", { name: /Download the curriculum sample/ })
      .getAttribute("href"),
  ).toBe("/downloads/Digital_Skills_Curriculum_Sample.pdf");
  expect(screen.getByText(/not a record of delivered training/)).toBeTruthy();
});

it("keeps recruiter downloads available and closes navigation predictably", async () => {
  const user = userEvent.setup();
  render(<Header />);
  const menu = screen.getByRole("button", { name: "Menu" });
  await user.click(menu);
  expect(menu.getAttribute("aria-expanded")).toBe("true");
  const cv = screen.getByRole("link", { name: "CV" });
  expect(cv.getAttribute("href")).toBe("/downloads/Joshua_Karisa_CV.pdf");
  expect(cv.hasAttribute("download")).toBe(true);
  await user.keyboard("{Escape}");
  expect(menu.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(menu);
  await user.click(menu);
  await user.click(screen.getByRole("link", { name: "About" }));
  expect(menu.getAttribute("aria-expanded")).toBe("false");
  await user.click(menu);
  await user.click(document.body);
  expect(menu.getAttribute("aria-expanded")).toBe("false");
});
