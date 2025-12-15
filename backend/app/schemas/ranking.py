from pydantic import BaseModel, Field
from typing import List

class CandidateIn(BaseModel):
    filename: str = Field(..., examples=["alice_resume.pdf"])

class RankRequest(BaseModel):
    job_description: str = Field(..., examples=["We need a React + FastAPI developer..."])
    candidates: List[CandidateIn]

class RankedCandidate(BaseModel):
    rank: int
    candidate_name: str
    filename: str
    score: float
    top_matched_skills: List[str]
    missing_skills: List[str]

class RankResponse(BaseModel):
    results: List[RankedCandidate]
