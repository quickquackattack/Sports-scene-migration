from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr


class RecruitResponse(BaseModel):
    id: int
    name: str
    slug: str
    school: Optional[str] = None
    position: Optional[str] = None
    height: Optional[str] = None
    weight: Optional[str] = None
    highlight_url: Optional[str] = None
    offers: Optional[str] = None
    photo_url: Optional[str] = None
    bio: Optional[str] = None
    status: str
    sport_id: Optional[int] = None
    region_id: Optional[int] = None
    conference_id: Optional[int] = None
    graduating_class_id: Optional[int] = None
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}

    @property
    def offers_list(self) -> List[str]:
        if not self.offers:
            return []
        return [o.strip() for o in self.offers.split(",") if o.strip()]


class RecruitCreate(BaseModel):
    name: str
    school: Optional[str] = None
    position: Optional[str] = None
    height: Optional[str] = None
    weight: Optional[str] = None
    highlight_url: Optional[str] = None
    contact_email: Optional[str] = None
    bio: Optional[str] = None
    sport_id: Optional[int] = None
    region_id: Optional[int] = None
    conference_id: Optional[int] = None
    graduating_class_id: Optional[int] = None
