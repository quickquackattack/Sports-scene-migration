from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from typing import Optional
from datetime import datetime, timezone

from database import get_db
from models.stream import StreamEvent
from schemas.stream import StreamResponse, StreamStatusUpdate

router = APIRouter(prefix="/streams", tags=["streams"])


@router.get("/live", response_model=list[StreamResponse])
async def get_live_streams(
    limit: int = Query(6, ge=1, le=20),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(StreamEvent)
        .where(StreamEvent.status == "live")
        .order_by(StreamEvent.start_time.desc())
        .limit(limit)
    )
    return result.scalars().all()


@router.get("/upcoming", response_model=list[StreamResponse])
async def get_upcoming_streams(
    limit: int = Query(8, ge=1, le=20),
    db: AsyncSession = Depends(get_db),
):
    now = datetime.now(timezone.utc)
    result = await db.execute(
        select(StreamEvent)
        .where(and_(
            StreamEvent.status == "scheduled",
            StreamEvent.start_time >= now,
        ))
        .order_by(StreamEvent.start_time.asc())
        .limit(limit)
    )
    return result.scalars().all()


@router.get("/vod", response_model=list[StreamResponse])
async def get_vod_streams(
    limit: int = Query(6, ge=1, le=20),
    sport_id: Optional[int] = None,
    db: AsyncSession = Depends(get_db),
):
    conditions = [
        StreamEvent.status == "ended",
        StreamEvent.vod_url.isnot(None),
    ]
    if sport_id:
        conditions.append(StreamEvent.sport_id == sport_id)

    result = await db.execute(
        select(StreamEvent)
        .where(and_(*conditions))
        .order_by(StreamEvent.start_time.desc())
        .limit(limit)
    )
    return result.scalars().all()


@router.get("/{stream_id}", response_model=StreamResponse)
async def get_stream(stream_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(StreamEvent).where(StreamEvent.id == stream_id))
    stream = result.scalar_one_or_none()
    if not stream:
        raise HTTPException(status_code=404, detail="Stream not found")
    return stream


@router.patch("/{stream_id}/status", response_model=StreamResponse)
async def update_stream_status(
    stream_id: int,
    body: StreamStatusUpdate,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(StreamEvent).where(StreamEvent.id == stream_id))
    stream = result.scalar_one_or_none()
    if not stream:
        raise HTTPException(status_code=404, detail="Stream not found")
    if body.status not in ("scheduled", "live", "ended"):
        raise HTTPException(status_code=400, detail="Invalid status")
    stream.status = body.status
    await db.commit()
    await db.refresh(stream)
    return stream
