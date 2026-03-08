from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from pydantic import BaseModel

from database import get_db
from models.recruit import Recruit
from models.post import Post
from models.stream import StreamEvent
from schemas.recruit import RecruitResponse
from schemas.common import TaxonomyItem
from models.taxonomy import Sport, Region

router = APIRouter(prefix="/admin", tags=["admin"])


class ReviewAction(BaseModel):
    reason: Optional[str] = None


class SubmissionCounts(BaseModel):
    total: int
    posts: int
    recruits: int
    streams: int


@router.get("/submissions/counts", response_model=SubmissionCounts)
async def get_submission_counts(db: AsyncSession = Depends(get_db)):
    recruit_count = (await db.execute(
        select(func.count(Recruit.id)).where(Recruit.status == "pending")
    )).scalar_one()

    post_count = (await db.execute(
        select(func.count(Post.id)).where(Post.status == "pending")
    )).scalar_one()

    stream_count = (await db.execute(
        select(func.count(StreamEvent.id)).where(StreamEvent.status == "scheduled")
    )).scalar_one()

    return SubmissionCounts(
        total=recruit_count + post_count,
        posts=post_count,
        recruits=recruit_count,
        streams=stream_count,
    )


@router.get("/submissions/pending", response_model=list[RecruitResponse])
async def get_pending_recruits(
    sport_id: Optional[int] = None,
    region_id: Optional[int] = None,
    db: AsyncSession = Depends(get_db),
):
    conditions = [Recruit.status == "pending"]
    if sport_id:
        conditions.append(Recruit.sport_id == sport_id)
    if region_id:
        conditions.append(Recruit.region_id == region_id)

    from sqlalchemy import and_
    result = await db.execute(
        select(Recruit)
        .where(and_(*conditions))
        .order_by(Recruit.created_at.asc())
    )
    return result.scalars().all()


@router.post("/submissions/{recruit_id}/approve", response_model=RecruitResponse)
async def approve_recruit(
    recruit_id: int,
    body: ReviewAction,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Recruit).where(Recruit.id == recruit_id))
    recruit = result.scalar_one_or_none()
    if not recruit:
        raise HTTPException(status_code=404, detail="Recruit not found")
    recruit.status = "approved"
    await db.commit()
    await db.refresh(recruit)
    return recruit


@router.post("/submissions/{recruit_id}/reject", response_model=RecruitResponse)
async def reject_recruit(
    recruit_id: int,
    body: ReviewAction,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Recruit).where(Recruit.id == recruit_id))
    recruit = result.scalar_one_or_none()
    if not recruit:
        raise HTTPException(status_code=404, detail="Recruit not found")
    recruit.status = "rejected"
    await db.commit()
    await db.refresh(recruit)
    return recruit


@router.get("/taxonomies/sports", response_model=list[TaxonomyItem])
async def list_sports(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Sport).order_by(Sport.name))
    return result.scalars().all()


@router.get("/taxonomies/regions", response_model=list[TaxonomyItem])
async def list_regions(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Region).order_by(Region.name))
    return result.scalars().all()
