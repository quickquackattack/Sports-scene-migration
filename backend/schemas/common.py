from typing import Generic, List, TypeVar
from pydantic import BaseModel

T = TypeVar("T")


class TaxonomyItem(BaseModel):
    id: int
    name: str
    slug: str

    model_config = {"from_attributes": True}


class PaginatedResponse(BaseModel, Generic[T]):
    items: List[T]
    total: int
    page: int
    per_page: int
    total_pages: int
