from pydantic import BaseModel


class ProductResponse(BaseModel):
    product_id: str
    name: str
    category: str
    price: float
    stock: int
    description: str