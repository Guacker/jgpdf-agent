from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import RoleSchema, RoleCreateSchema

router = APIRouter()


@router.get("/roles", response_model=List[RoleSchema])
async def list_roles():
    """获取角色列表"""
    return []


@router.post("/roles", response_model=RoleSchema)
async def create_role(role: RoleCreateSchema):
    """创建新角色"""
    # 占位实现
    return {}
