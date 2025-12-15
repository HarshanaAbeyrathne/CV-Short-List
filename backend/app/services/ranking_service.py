import hashlib
from app.schemas.ranking import RankRequest, RankResponse, RankedCandidate

MOCK_SKILLS_POOL = ["React", "TypeScript", "FastAPI", "Python", "SQL", "Docker"]

def deterministic_score(filename: str) -> float:
    h = hashlib.md5(filename.encode("utf-8")).hexdigest()
    n = int(h[:8], 16)
    return (n % 1000) / 1000.0

def name_from_filename(filename: str) -> str:
    base = filename.rsplit(".", 1)[0]
    base = base.replace("_", " ").replace("-", " ").strip()
    return base.title() if base else "Unknown"

def rank_candidates(req: RankRequest) -> RankResponse:
    scored = []
    for c in req.candidates:
        s = deterministic_score(c.filename)
        top = MOCK_SKILLS_POOL[: max(1, int(s * len(MOCK_SKILLS_POOL)))]
        missing = MOCK_SKILLS_POOL[len(top):]

        scored.append({
            "candidate_name": name_from_filename(c.filename),
            "filename": c.filename,
            "score": round(s, 3),
            "top_matched_skills": top,
            "missing_skills": missing,
        })

    scored.sort(key=lambda x: x["score"], reverse=True)

    results = [RankedCandidate(rank=i, **item) for i, item in enumerate(scored, start=1)]
    return RankResponse(results=results)
