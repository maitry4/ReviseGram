import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import * as api from "../api/client.js";
import BookmarksPage from "../pages/BookmarksPage.jsx";
import Home from "../pages/Home.jsx";

vi.mock("../api/client.js", () => ({
  getSubjects: vi.fn(), getQuestionsBySubject: vi.fn(), getQuestionsByIds: vi.fn(),
}));
const subjects = [{ slug: "os", name: "OS", count: 20 }, { slug: "cn", name: "CN", count: 25 }];
const saved = [
  { id: "os-01", subject: "os", question: "What is an OS?", answer: "A", position: 0 },
  { id: "cn-02", subject: "cn", question: "TCP vs UDP?", answer: "B", position: 1 },
];
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); api.getSubjects.mockResolvedValue(subjects); });

describe("Home", () => {
  it("shows one panel per subject with its progress, and opens it (F7)", async () => {
    localStorage.setItem("viewed", JSON.stringify({ os: ["os-01", "os-02"] }));
    const open = vi.fn();
    render(<Home onSelectSubject={open} />);
    await userEvent.click(await screen.findByText("OS"));
    expect(screen.getByText("25 Questions")).toBeInTheDocument();
    expect(screen.getByText("10%")).toBeInTheDocument();
    expect(open).toHaveBeenCalledWith(subjects[0]);
  });
  it("shows a friendly message when the API fails (F8)", async () => {
    api.getSubjects.mockRejectedValue(new Error("down"));
    render(<Home onSelectSubject={() => {}} />);
    expect(await screen.findByText(/can't reach the server/i)).toBeInTheDocument();
  });
});

describe("BookmarksPage", () => {
  it("shows an empty state when nothing is saved (F9)", async () => {
    api.getQuestionsByIds.mockResolvedValue([]);
    render(<BookmarksPage onBack={() => {}} />);
    expect(await screen.findByText(/nothing saved yet/i)).toBeInTheDocument();
  });
  it("lists saved questions with their subject, loading exactly the saved ids", async () => {
    localStorage.setItem("bookmarks", JSON.stringify(["os-01", "cn-02"]));
    api.getQuestionsByIds.mockResolvedValue(saved);
    render(<BookmarksPage onBack={() => {}} />);
    expect(await screen.findByText("TCP vs UDP?")).toBeInTheDocument();
    expect(screen.getByText("CN")).toBeInTheDocument();
    expect(api.getQuestionsByIds).toHaveBeenCalledWith(["os-01", "cn-02"]);
  });
  it("removes one bookmark from the list (F13)", async () => {
    localStorage.setItem("bookmarks", JSON.stringify(["os-01", "cn-02"]));
    api.getQuestionsByIds.mockResolvedValue(saved);
    render(<BookmarksPage onBack={() => {}} />);
    await userEvent.click((await screen.findAllByRole("button", { name: "Bookmark" }))[0]);
    expect(screen.queryByText("What is an OS?")).not.toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("bookmarks"))).toEqual(["cn-02"]);
  });
  it("clears all bookmarks only after a second tap (F14)", async () => {
    localStorage.setItem("bookmarks", JSON.stringify(["os-01", "cn-02"]));
    api.getQuestionsByIds.mockResolvedValue(saved);
    render(<BookmarksPage onBack={() => {}} />);
    await userEvent.click(await screen.findByRole("button", { name: "Clear All Bookmarks" }));
    expect(screen.getByText("TCP vs UDP?")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Tap again to confirm" }));
    expect(await screen.findByText(/nothing saved yet/i)).toBeInTheDocument();
    expect(getStored()).toBeNull();
  });
  it("opens the question feed at the tapped bookmark row (F16)", async () => {
    localStorage.setItem("bookmarks", JSON.stringify(["os-01", "cn-02"]));
    localStorage.setItem("viewed", JSON.stringify({ os: ["os-01"], cn: ["cn-02"] }));
    api.getQuestionsByIds.mockResolvedValue(saved);
    render(<BookmarksPage onBack={() => {}} />);
    await userEvent.click(await screen.findByText("TCP vs UDP?"));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByRole("button", { name: "Done" })).toBeInTheDocument();
  });
});
const getStored = () => localStorage.getItem("bookmarks");
