from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from database import Base


class StreamEvent(Base):
    __tablename__ = "stream_events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False)
    slug = Column(String(500), unique=True, nullable=False, index=True)
    stream_url = Column(String(1000), nullable=True)
    status = Column(String(20), default="scheduled")  # scheduled | live | ended
    start_time = Column(DateTime(timezone=True), nullable=True)
    vod_url = Column(String(1000), nullable=True)
    thumbnail_url = Column(String(1000), nullable=True)
    description = Column(Text, nullable=True)
    home_team = Column(String(200), nullable=True)
    away_team = Column(String(200), nullable=True)
    sport_id = Column(Integer, ForeignKey("sports.id"), nullable=True)
    region_id = Column(Integer, ForeignKey("regions.id"), nullable=True)
    chat_room_arn = Column(String(500), nullable=True)
    chat_endpoint = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
