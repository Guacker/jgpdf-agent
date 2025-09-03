from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import MessageSchema, MessageCreateSchema

router = APIRouter()


@router.get("/messages", response_model=List[MessageSchema])
async def list_messages():
    """获取消息列表"""
    return []


@router.post("/messages", response_model=MessageSchema)
async def create_message(message: MessageCreateSchema):
    """创建新消息"""
    # 占位实现
    return {}
