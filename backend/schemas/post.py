from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class PostResponse(BaseModel):
    id: int
    title: str
    slug: str
    excerpt: Optional[str] = None
    thumbnail_url: Optional[str] = None
    category: Optional[str] = None
    author: Optional[str] = None
    sport_id: Optional[int] = None
    region_id: Optional[int] = None
    published_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class PostDetailResponse(PostResponse):
    content: Optional[str] = None
