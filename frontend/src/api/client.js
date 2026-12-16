async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}
export const getSubjects = () => get("/api/subjects");
export const getQuestionsBySubject = (slug, { priority } = {}) => {
  const params = new URLSearchParams({ subject: slug });
  if (priority) params.set("priority", priority);
  return get(`/api/questions?${params.toString()}`);
};
export const getQuestionsByIds = (ids) =>
  ids.length ? get(`/api/questions?ids=${ids.map(encodeURIComponent).join(",")}`) : Promise.resolve([]);
export const searchQuestions = ({ q, subject, priority } = {}) => {
  const params = new URLSearchParams();
  if (q !== undefined && q !== null && q.trim()) params.set("q", q.trim());
  if (subject) params.set("subject", subject);
  if (priority) params.set("priority", priority);
  return get(`/api/questions?${params.toString()}`);
};
