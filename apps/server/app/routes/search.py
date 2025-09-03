from fastapi import APIRouter, HTTPException
from app.models.schemas import SearchRequest, SearchResponse

router = APIRouter()


@router.post("/search", response_model=SearchResponse)
async def search_content(request: SearchRequest):
    """搜索内容"""
    # 占位实现
    return SearchResponse(results=[])
