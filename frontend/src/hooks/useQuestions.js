import * as api from "../api/client.js";
import { useRemote } from "./useRemote.js";

export const useSubjects = () => useRemote(api.getSubjects, "subjects");
export const useQuestionsBySubject = (slug) => useRemote(() => api.getQuestionsBySubject(slug), slug);
export const useQuestionsByIds = (ids) => useRemote(() => api.getQuestionsByIds(ids), "bookmarks");
