def test_subjects_match_content(client, repo):  # B1
    body = client.get("/api/subjects").json()
    assert [s["slug"] for s in body] == [s.slug for s in repo.list_subjects()] and body

def test_questions_ordered_by_position(client):  # B2
    qs = client.get("/api/questions?subject=os").json()
    assert qs and [q["position"] for q in qs] == sorted(q["position"] for q in qs)
    assert all(q["subject"] == "os" for q in qs)

def test_unknown_subject_is_404(client):  # B3
    r = client.get("/api/questions?subject=xyz")
    assert r.status_code == 404 and "xyz" in r.json()["detail"]

def test_ids_return_only_those_questions(client):  # B8
    qs = client.get("/api/questions?ids=os-01,cn-02").json()
    assert {q["id"] for q in qs} == {"os-01", "cn-02"}

def test_unknown_and_empty_ids_are_ignored(client):
    assert client.get("/api/questions?ids=nope").json() == []
    assert client.get("/api/questions?ids=").json() == []

def test_missing_params_is_400(client):
    assert client.get("/api/questions").status_code == 400
