from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from database import Base


class Recruit(Base):
    __tablename__ = "recruits"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(300), nullable=False)
    slug = Column(String(300), unique=True, nullable=False, index=True)
    school = Column(String(300), nullable=True)
    position = Column(String(100), nullable=True)
    height = Column(String(20), nullable=True)   # e.g. "6'2\""
    weight = Column(String(20), nullable=True)   # e.g. "185 lbs"
    highlight_url = Column(String(1000), nullable=True)
    offers = Column(Text, nullable=True)         # comma-separated college names
    contact_email = Column(String(300), nullable=True)
    photo_url = Column(String(1000), nullable=True)
    bio = Column(Text, nullable=True)
    status = Column(String(20), default="pending")  # pending | approved | rejected
    sport_id = Column(Integer, ForeignKey("sports.id"), nullable=True)
    region_id = Column(Integer, ForeignKey("regions.id"), nullable=True)
    conference_id = Column(Integer, ForeignKey("conferences.id"), nullable=True)
    graduating_class_id = Column(Integer, ForeignKey("graduating_classes.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
