from fastapi import APIRouter, HTTPException
from backend.schemas.order import OrderResponse
from backend.services.order_service import get_order_by_id

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


@router.get("/{order_id}", response_model=OrderResponse)
def get_order(order_id: str):
    order = get_order_by_id(order_id)

    if not order:
        raise HTTPException(
            status_code=404,
            detail=f"Order {order_id} not found"
        )

    return order