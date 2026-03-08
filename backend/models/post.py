from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from database import Base


class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False)
    slug = Column(String(500), unique=True, nullable=False, index=True)
    content = Column(Text, nullable=True)
    excerpt = Column(Text, nullable=True)
    thumbnail_url = Column(String(1000), nullable=True)
    category = Column(String(100), nullable=True)
    status = Column(String(20), default="published")
    sport_id = Column(Integer, ForeignKey("sports.id"), nullable=True)
    region_id = Column(Integer, ForeignKey("regions.id"), nullable=True)
    author = Column(String(200), nullable=True)
    published_at = Column(DateTime(timezone=True), server_default=func.now())
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
