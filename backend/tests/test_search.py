def test_search_matches_question_text(client):  # B11
    r = client.get("/api/questions", params={"q": "deadlock"})
    assert r.status_code == 200
    qs = r.json()
    assert qs and {"os-07", "dbms-17"} <= {q["id"] for q in qs}

def test_search_matches_answer_text_case_insensitive(client):  # B12
    r = client.get("/api/questions", params={"q": "ATOMICITY"})
    assert r.status_code == 200
    qs = r.json()
    assert [q["id"] for q in qs] == ["dbms-03"]

def test_search_with_subject_filters_subject(client):  # B13
    r = client.get("/api/questions", params={"q": "deadlock", "subject": "os"})
    assert r.status_code == 200
    qs = r.json()
    assert qs and all(q["subject"] == "os" for q in qs)
    assert "os-07" in {q["id"] for q in qs}

def test_subject_with_priority_filters_priority(client):  # B14
    all_os = client.get("/api/questions", params={"subject": "os"}).json()
    must_os = client.get("/api/questions", params={"subject": "os", "priority": "must-know"}).json()
    assert must_os and len(must_os) < len(all_os)
    assert all(q["subject"] == "os" and q["priority"] == "must-know" for q in must_os)

def test_search_with_priority_applies_both_filters(client):  # B15
    all_matches = client.get("/api/questions", params={"q": "process"}).json()
    must_matches = client.get("/api/questions", params={"q": "process", "priority": "must-know"}).json()
    assert must_matches and len(must_matches) < len(all_matches)
    assert all(
        q["priority"] == "must-know"
        and ("process" in q["question"].lower() or "process" in q["answer"].lower())
        for q in must_matches
    )

def test_search_short_query_is_400(client):  # B16
    assert client.get("/api/questions", params={"q": "a"}).status_code == 400
    assert client.get("/api/questions", params={"q": " a "}).status_code == 400

def test_invalid_priority_is_400(client):  # B17
    assert client.get("/api/questions", params={"subject": "os", "priority": "hard"}).status_code == 400
    assert client.get("/api/questions", params={"q": "deadlock", "priority": "hard"}).status_code == 400

def test_like_wildcards_are_matched_literally(client):  # B18
    pct = client.get("/api/questions", params={"q": "%%"})
    underscore = client.get("/api/questions", params={"q": "__"})
    assert pct.status_code == 200 and pct.json() == []
    assert underscore.status_code == 200
    qs = underscore.json()
    assert qs and len(qs) < 10
    assert all("__" in q["question"] or "__" in q["answer"] for q in qs)

def test_search_no_match_returns_empty_list(client):  # B19
    r = client.get("/api/questions", params={"q": "zzznomatch"})
    assert r.status_code == 200 and r.json() == []

def test_search_orders_by_subject_and_position_capped_at_50(client, repo):  # B20
    r = client.get("/api/questions", params={"q": "is"})
    assert r.status_code == 200
    qs = r.json()
    assert len(qs) == 50
    subject_order = {s.slug: i for i, s in enumerate(repo.list_subjects())}
    keys = [(subject_order[q["subject"]], q["position"]) for q in qs]
    assert keys == sorted(keys)
