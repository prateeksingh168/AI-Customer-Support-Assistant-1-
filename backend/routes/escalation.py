from fastapi import APIRouter, HTTPException

from backend.schemas.escalation import (
    EscalationCreate,
    EscalationResponse
)

from backend.services.escalation_service import (
    create_escalation,
    get_escalation_by_id
)


router = APIRouter(
    prefix="/escalate",
    tags=["Human Support Escalation"]
)


@router.post("/", response_model=EscalationResponse, status_code=201)
def add_escalation(escalation: EscalationCreate):
    return create_escalation(escalation)


@router.get("/{escalation_id}", response_model=EscalationResponse)
def get_escalation(escalation_id: str):
    escalation = get_escalation_by_id(escalation_id)

    if not escalation:
        raise HTTPException(
            status_code=404,
            detail=f"Escalation {escalation_id} not found"
        )

    return escalation