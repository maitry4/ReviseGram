import * as api from "../api/client.js";
import { useRemote } from "./useRemote.js";

export const useSubjects = () => useRemote(api.getSubjects, "subjects");
export const useQuestionsBySubject = (slug, priority = null) =>
  useRemote(() => api.getQuestionsBySubject(slug, { priority }), `${slug}:${priority || "all"}`);
export const useQuestionsByIds = (ids) => useRemote(() => api.getQuestionsByIds(ids), "bookmarks");
