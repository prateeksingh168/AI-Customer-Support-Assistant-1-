from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from typing import Literal


class ComplaintCreate(BaseModel):
    customer_name: str
    order_id: str
    subject: str
    description: str


class ComplaintResponse(BaseModel):
    ticket_id: str
    customer_name: str
    order_id: str
    subject: str
    description: str
    status: str
    created_at: datetime


class ComplaintStatusUpdate(BaseModel):
    status: Literal[
        "Open",
        "In Progress",
        "Resolved",
        "Closed"
    ]