import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import InterviewQuestionView from "../components/InterviewQuestionView.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import QuestionFeed from "../components/QuestionFeed.jsx";
import { themeFor } from "../theme.js";

const q = { id: "os-01", subject: "os", question: "What is an OS?", answer: "Manages hardware.", position: 0 };
const view = (props = {}) => (
  <InterviewQuestionView number={1} question={q} theme={themeFor("os")} bookmarked={false}
    onToggleBookmark={() => {}} onNext={() => {}} isLast={false} {...props} />
);
beforeEach(() => localStorage.clear());

describe("InterviewQuestionView", () => {
  it("shows the question and hides the answer (F1)", () => {
    render(view());
    expect(screen.getByText("What is an OS?")).toBeInTheDocument();
    expect(screen.queryByText("Manages hardware.")).not.toBeInTheDocument();
  });
  it("reveals and hides the answer (F2)", async () => {
    render(view());
    await userEvent.click(screen.getByRole("button", { name: /show answer/i }));
    expect(screen.getByText("Manages hardware.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /hide answer/i }));
    expect(screen.queryByText("Manages hardware.")).not.toBeInTheDocument();
  });
  it("bookmark button reports its state and toggles (F3, F4)", async () => {
    const toggle = vi.fn();
    const { rerender } = render(view({ onToggleBookmark: toggle }));
    const button = screen.getByRole("button", { name: "Bookmark" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    expect(toggle).toHaveBeenCalledTimes(1);
    rerender(view({ onToggleBookmark: toggle, bookmarked: true }));
    expect(screen.getByRole("button", { name: "Bookmark" })).toHaveAttribute("aria-pressed", "true");
  });
  it("Next Question calls onNext; the last one says Done", async () => {
    const next = vi.fn();
    const { rerender } = render(view({ onNext: next }));
    await userEvent.click(screen.getByRole("button", { name: /next question/i }));
    expect(next).toHaveBeenCalledTimes(1);
    rerender(view({ isLast: true }));
    expect(screen.getByRole("button", { name: "Done" })).toBeInTheDocument();
  });
});

describe("ProgressBar", () => {
  it("shows 50% for 25 of 50 (F5)", () => {
    render(<ProgressBar value={25} max={50} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
  it("shows 0% with nothing and does not crash (F6)", () => {
    render(<ProgressBar value={0} max={0} />);
    expect(screen.getByText("0%")).toBeInTheDocument();
  });
});

describe("QuestionFeed", () => {
  const two = [q, { ...q, id: "os-02", question: "What is a thread?", position: 1 }];
  it("shows a friendly error when loading fails (F8)", () => {
    render(<QuestionFeed title="OS" onBack={() => {}} questions={null} error />);
    expect(screen.getByText(/couldn't load questions/i)).toBeInTheDocument();
  });
  it("shows the empty text when there are no questions (F9)", () => {
    render(<QuestionFeed title="Bookmarks" onBack={() => {}} questions={[]} emptyText="Nothing saved yet." />);
    expect(screen.getByText("Nothing saved yet.")).toBeInTheDocument();
  });
  it("marks the question you reach as viewed and fills progress (F12)", () => {
    const os = { slug: "os", name: "OS", count: 2 };
    render(<QuestionFeed title="OS" subject={os} onBack={() => {}} questions={two} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("viewed"))).toEqual({ os: ["os-01"] });
  });
  it("shows feed position for Bookmarks even when all questions are already viewed", () => {
    localStorage.setItem("viewed", JSON.stringify({ os: ["os-01", "os-02"] }));
    render(<QuestionFeed title="Bookmarks" onBack={() => {}} questions={two} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
  it("bookmarking persists across a remount (F10)", async () => {
    const { unmount } = render(<QuestionFeed title="OS" onBack={() => {}} questions={[q]} />);
    await userEvent.click(screen.getByRole("button", { name: "Bookmark" }));
    unmount();
    render(<QuestionFeed title="OS" onBack={() => {}} questions={[q]} />);
    expect(screen.getByRole("button", { name: "Bookmark" })).toHaveAttribute("aria-pressed", "true");
  });
});
