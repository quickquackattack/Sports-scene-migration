from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, and_
from typing import Optional
import math
import re

from database import get_db
from models.recruit import Recruit
from schemas.recruit import RecruitResponse, RecruitCreate
from schemas.common import PaginatedResponse

router = APIRouter(prefix="/recruits", tags=["recruits"])


def slugify(name: str) -> str:
    slug = name.lower().strip()
    slug = re.sub(r"[^\w\s-]", "", slug)
    slug = re.sub(r"[\s_-]+", "-", slug)
    return slug


@router.get("", response_model=PaginatedResponse[RecruitResponse])
async def list_recruits(
    page: int = Query(1, ge=1),
    per_page: int = Query(12, ge=1, le=50),
    sport_id: Optional[int] = None,
    region_id: Optional[int] = None,
    graduating_class_id: Optional[int] = None,
    db: AsyncSession = Depends(get_db),
):
    conditions = [Recruit.status == "approved"]
    if sport_id:
        conditions.append(Recruit.sport_id == sport_id)
    if region_id:
        conditions.append(Recruit.region_id == region_id)
    if graduating_class_id:
        conditions.append(Recruit.graduating_class_id == graduating_class_id)

    where = and_(*conditions)
    total_result = await db.execute(
        select(func.count(Recruit.id)).where(where)
    )
    total = total_result.scalar_one()

    result = await db.execute(
        select(Recruit)
        .where(where)
        .order_by(Recruit.created_at.desc())
        .offset((page - 1) * per_page)
        .limit(per_page)
    )
    recruits = result.scalars().all()

    return PaginatedResponse(
        items=recruits,
        total=total,
        page=page,
        per_page=per_page,
        total_pages=max(1, math.ceil(total / per_page)),
    )


@router.get("/{recruit_id}", response_model=RecruitResponse)
async def get_recruit(recruit_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Recruit).where(Recruit.id == recruit_id))
    recruit = result.scalar_one_or_none()
    if not recruit:
        raise HTTPException(status_code=404, detail="Recruit not found")
    return recruit


@router.post("", response_model=RecruitResponse, status_code=201)
async def create_recruit(body: RecruitCreate, db: AsyncSession = Depends(get_db)):
    base_slug = slugify(body.name)
    slug = base_slug
    counter = 1
    while True:
        existing = await db.execute(select(Recruit).where(Recruit.slug == slug))
        if not existing.scalar_one_or_none():
            break
        slug = f"{base_slug}-{counter}"
        counter += 1

    recruit = Recruit(**body.model_dump(), slug=slug, status="pending")
    db.add(recruit)
    await db.commit()
    await db.refresh(recruit)
    return recruit
