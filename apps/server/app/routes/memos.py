from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import MemoSchema, MemoCreateSchema

router = APIRouter()


@router.get("/memos", response_model=List[MemoSchema])
async def list_memos():
    """获取备忘录列表"""
    return []


@router.post("/memos", response_model=MemoSchema)
async def create_memo(memo: MemoCreateSchema):
    """创建新备忘录"""
    # 占位实现
    return {}
