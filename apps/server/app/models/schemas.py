from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from uuid import UUID, uuid4


# 会话相关Schema
class ConversationCreateSchema(BaseModel):
    title: str
    model_id: str


class ConversationSchema(ConversationCreateSchema):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)


# 消息相关Schema
class MessageCreateSchema(BaseModel):
    conversation_id: UUID
    content: str
    role: str = "user"
    model_id: Optional[str] = None


class MessageSchema(MessageCreateSchema):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=datetime.now)


# 备忘录相关Schema
class MemoCreateSchema(BaseModel):
    conversation_id: UUID
    content: str
    locked: bool = False


class MemoSchema(MemoCreateSchema):
    id: UUID = Field(default_factory=uuid4)
    version: int = 1
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)


# 搜索相关Schema
class SearchRequest(BaseModel):
    query: str
    limit: int = 5


class SearchResultItem(BaseModel):
    content: str
    source: str
    timestamp: datetime


class SearchResponse(BaseModel):
    results: List[SearchResultItem]


# 角色相关Schema
class RoleCreateSchema(BaseModel):
    name: str
    description: str
    prompt_template: str


class RoleSchema(RoleCreateSchema):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)
