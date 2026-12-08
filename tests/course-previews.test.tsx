import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CoursePreview, CourseThumbnail } from "../src/CoursePreview";
import { App } from "../src/App";
import { courseSnippets } from "../src/courseSnippets";
const originalScrollIntoView = Element.prototype.scrollIntoView;
beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
  vi.restoreAllMocks();
  Element.prototype.scrollIntoView = originalScrollIntoView;
});

it("lets a learner navigate, track completion and undo a completed lesson", async () => {
  const user = userEvent.setup();
  render(<CoursePreview projectId="shazmeen" />);
  const nav = screen.getByRole("navigation", {
    name: "Preview course lessons",
  });
  expect(
    within(nav)
      .getByRole("button", { name: /Recognise the pattern/ })
      .getAttribute("aria-current"),
  ).toBe("step");
  await user.click(
    screen.getByRole("button", { name: "Mark lesson complete" }),
  );
  expect(screen.getByRole("progressbar").getAttribute("value")).toBe("33");
  await user.click(screen.getByRole("button", { name: "Next lesson" }));
  expect(
    screen.getByRole("heading", { name: "Ask for what you need without guessing their intent." }),
  ).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: "Compare with an example" }),
  );
  expect(screen.getByText(/I noticed we paused the conversation/).hidden).toBe(
    false,
  );
  await user.click(
    within(nav).getByRole("button", { name: /Recognise the pattern/ }),
  );
  await user.click(screen.getByRole("button", { name: "Lesson complete" }));
  expect(screen.getByRole("progressbar").getAttribute("value")).toBe("0");
  await user.click(screen.getByRole("button", { name: "Next lesson" }));
  expect(
    screen
      .getByRole("button", { name: "Compare with an example" })
      .getAttribute("aria-expanded"),
  ).toBe("false");
});

it("keeps draft course content distinct and resets an example when changing lessons", async () => {
  const user = userEvent.setup();
  render(<CoursePreview projectId="sstc" />);
  expect(screen.getByText(/In development · Draft learner view/)).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: "Compare with an example" }),
  );
  expect(screen.getByText(/Audience: local customers/).hidden).toBe(false);
  await user.click(
    screen.getByRole("button", { name: /03 Review and improve/ }),
  );
  expect(
    screen.getByText(/Keep the first draft, the revised asset/),
  ).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: "Back to first lesson" }),
  );
  expect(
    screen
      .getByRole("button", { name: "Compare with an example" })
      .getAttribute("aria-expanded"),
  ).toBe("false");
});

it("opens the working software simulation inside its course", async () => {
  const user = userEvent.setup();
  render(<CoursePreview projectId="zest" />);
  await user.click(
    screen.getByRole("button", { name: /02 Watch, try, then test/ }),
  );
  await user.click(screen.getByRole("button", { name: "03 Test" }));
  await user.selectOptions(
    screen.getByLabelText("Request category"),
    "Account access",
  );
  await user.selectOptions(screen.getByLabelText("Priority"), "Normal");
  await user.selectOptions(
    screen.getByLabelText("Assign to"),
    "Customer support",
  );
  await user.click(screen.getByRole("button", { name: "Check request" }));
  expect(screen.getByText(/Request check complete/)).toBeTruthy();
});

it.each(Object.keys(courseSnippets))(
  "provides an honest learner preview for %s",
  (projectId) => {
    const { unmount } = render(<CoursePreview projectId={projectId} />);
    expect(screen.getByText(courseSnippets[projectId].note)).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("value")).toBe("0");
    unmount();
    const { container } = render(<CourseThumbnail projectId={projectId} />);
    expect(container.querySelector('[aria-hidden="true"]')).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  },
);

it("lands a direct course-preview link at the rendered lesson section", () => {
  const scroll = vi.fn();
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = scroll;
  try {
    window.history.replaceState(null, "", "/work/barakaz#inside-course");
    render(<App />);
    expect(scroll).toHaveBeenCalledWith({
      behavior: "instant",
      block: "start",
    });
    expect(scroll.mock.instances[0]).toBe(
      document.getElementById("inside-course"),
    );
  } finally {
    Element.prototype.scrollIntoView = original;
  }
});

it("uses separate branded layouts and a lesson-specific workbook", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<CoursePreview projectId="barakaz" />);
  const outline = screen.getByRole("complementary", { name: "Guide overview" });
  await user.click(within(outline).getByRole("button", { name: "Build the listing" }));
  expect(screen.getByRole("heading", { name: "One listing. Six clear steps." })).toBeTruthy();
  expect(screen.getByRole("link", { name: /original Vendor Academy guide/ }).getAttribute("href")).toContain("/vendors/product-listing-tutorial");
  unmount();
  render(<CoursePreview projectId="shazmeen" />);
  expect(screen.getByText("Text preview. Enrolled videos aren’t included.")).toBeTruthy();
  const workbook = () => screen.getByRole("link", { name: /sample workbook/i });
  expect(workbook().getAttribute("download")).toBe("shazmeen-sample-workbook-1.txt");
  await user.click(screen.getByRole("button", { name: "Next lesson" }));
  expect(workbook().getAttribute("download")).toBe("shazmeen-sample-workbook-2.txt");
  expect(decodeURIComponent(workbook().getAttribute("href") ?? "")).toContain("Practise a clear request");
});
