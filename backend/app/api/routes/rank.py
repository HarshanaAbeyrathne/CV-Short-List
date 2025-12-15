from fastapi import APIRouter
from app.schemas.ranking import RankRequest, RankResponse
from app.services.ranking_service import rank_candidates

router = APIRouter()

@router.post("/rank", response_model=RankResponse)
def rank(req: RankRequest):
    return rank_candidates(req)
