from pydantic import BaseModel


class OrderResponse(BaseModel):
    order_id: str
    customer_name: str
    product: str
    status: str
    estimated_delivery: str