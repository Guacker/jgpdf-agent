from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import ConversationSchema, ConversationCreateSchema

router = APIRouter()


@router.get("/conversations", response_model=List[ConversationSchema])
async def list_conversations():
    """获取会话列表"""
    return []


@router.post("/conversations", response_model=ConversationSchema)
async def create_conversation(conversation: ConversationCreateSchema):
    """创建新会话"""
    # 占位实现
    return {}
