from typing import List

from fastapi import APIRouter, HTTPException

from backend.schemas.product import ProductResponse
from backend.services.product_service import (
    get_all_products,
    get_product_by_id
)


router = APIRouter(
    prefix="/products",
    tags=["Products"]
)


@router.get("/", response_model=List[ProductResponse])
def get_products():
    return get_all_products()


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: str):
    product = get_product_by_id(product_id)

    if not product:
        raise HTTPException(
            status_code=404,
            detail=f"Product {product_id} not found"
        )

    return product