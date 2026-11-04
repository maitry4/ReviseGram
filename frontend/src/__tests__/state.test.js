import { clearBookmarks, getBookmarkIds, setBookmarked } from "../state/bookmarks.js";
import { getViewedMap, markViewed } from "../state/viewed.js";

beforeEach(() => localStorage.clear());

it("adds, de-duplicates, removes and clears bookmarks (F11)", () => {
  setBookmarked("os-01", true);
  setBookmarked("os-01", true);
  setBookmarked("cn-02", true);
  expect(getBookmarkIds()).toEqual(["os-01", "cn-02"]);
  setBookmarked("os-01", false);
  expect(getBookmarkIds()).toEqual(["cn-02"]);
  clearBookmarks();
  expect(getBookmarkIds()).toEqual([]);
});
it("survives corrupted storage", () => {
  localStorage.setItem("bookmarks", "{not json");
  localStorage.setItem("viewed", "[1,2]");
  expect(getBookmarkIds()).toEqual([]);
  expect(getViewedMap()).toEqual({});
});
it("records viewed questions once per subject", () => {
  markViewed("os", "os-01");
  markViewed("os", "os-01");
  markViewed("cn", "cn-03");
  expect(getViewedMap()).toEqual({ os: ["os-01"], cn: ["cn-03"] });
});
