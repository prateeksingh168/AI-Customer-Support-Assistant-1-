from pydantic import BaseModel
from datetime import datetime
from typing import Literal


class EscalationCreate(BaseModel):
    customer_name: str
    ticket_id: str
    reason: str
    priority: Literal[
        "Low",
        "Medium",
        "High",
        "Urgent"
    ] = "Medium"


class EscalationResponse(BaseModel):
    escalation_id: str
    customer_name: str
    ticket_id: str
    reason: str
    priority: str
    status: str
    created_at: datetime