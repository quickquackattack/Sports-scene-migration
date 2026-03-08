from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class StreamResponse(BaseModel):
    id: int
    title: str
    slug: str
    stream_url: Optional[str] = None
    status: str
    start_time: Optional[datetime] = None
    vod_url: Optional[str] = None
    thumbnail_url: Optional[str] = None
    description: Optional[str] = None
    home_team: Optional[str] = None
    away_team: Optional[str] = None
    sport_id: Optional[int] = None
    region_id: Optional[int] = None
    chat_room_arn: Optional[str] = None
    chat_endpoint: Optional[str] = None

    model_config = {"from_attributes": True}


class StreamStatusUpdate(BaseModel):
    status: str  # scheduled | live | ended
