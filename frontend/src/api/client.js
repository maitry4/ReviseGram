async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}
export const getSubjects = () => get("/api/subjects");
export const getQuestionsBySubject = (slug) => get(`/api/questions?subject=${encodeURIComponent(slug)}`);
export const getQuestionsByIds = (ids) =>
  ids.length ? get(`/api/questions?ids=${ids.map(encodeURIComponent).join(",")}`) : Promise.resolve([]);
