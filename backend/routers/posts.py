from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, and_
from typing import Optional
import math

from database import get_db
from models.post import Post
from schemas.post import PostResponse, PostDetailResponse
from schemas.common import PaginatedResponse

router = APIRouter(prefix="/posts", tags=["posts"])


@router.get("", response_model=PaginatedResponse[PostResponse])
async def list_posts(
    page: int = Query(1, ge=1),
    per_page: int = Query(10, ge=1, le=50),
    category: Optional[str] = None,
    sport_id: Optional[int] = None,
    region_id: Optional[int] = None,
    db: AsyncSession = Depends(get_db),
):
    conditions = [Post.status == "published"]
    if category:
        conditions.append(Post.category == category)
    if sport_id:
        conditions.append(Post.sport_id == sport_id)
    if region_id:
        conditions.append(Post.region_id == region_id)

    where = and_(*conditions)
    total_result = await db.execute(select(func.count()).where(Post.__table__.c.id.in_(
        select(Post.id).where(where)
    )))
    total = total_result.scalar_one()

    result = await db.execute(
        select(Post)
        .where(where)
        .order_by(Post.published_at.desc())
        .offset((page - 1) * per_page)
        .limit(per_page)
    )
    posts = result.scalars().all()

    return PaginatedResponse(
        items=posts,
        total=total,
        page=page,
        per_page=per_page,
        total_pages=max(1, math.ceil(total / per_page)),
    )


@router.get("/{slug}", response_model=PostDetailResponse)
async def get_post(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Post).where(Post.slug == slug))
    post = result.scalar_one_or_none()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post
