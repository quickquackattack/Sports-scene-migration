from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from database import get_db
from models.taxonomy import Sport, Region, Conference, GraduatingClass
from schemas.common import TaxonomyItem

router = APIRouter(prefix="/taxonomies", tags=["taxonomies"])


@router.get("/sports", response_model=list[TaxonomyItem])
async def list_sports(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Sport).order_by(Sport.name))
    return result.scalars().all()


@router.get("/regions", response_model=list[TaxonomyItem])
async def list_regions(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Region).order_by(Region.name))
    return result.scalars().all()


@router.get("/conferences", response_model=list[TaxonomyItem])
async def list_conferences(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Conference).order_by(Conference.name))
    return result.scalars().all()


@router.get("/graduating-classes", response_model=list[TaxonomyItem])
async def list_graduating_classes(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(GraduatingClass).order_by(GraduatingClass.year))
    return result.scalars().all()
