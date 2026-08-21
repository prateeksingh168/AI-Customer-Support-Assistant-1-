from fastapi import APIRouter, HTTPException

from backend.schemas.complaint import (
    ComplaintCreate,
    ComplaintResponse,
    ComplaintStatusUpdate
)

from backend.services.complaint_service import (
    create_complaint,
    get_complaint_by_id,
    update_complaint_status,
    get_all_complaints
)


router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"]
)


# Create Complaint
@router.post("/", response_model=ComplaintResponse, status_code=201)
def add_complaint(complaint: ComplaintCreate):
    return create_complaint(complaint)


# Get All Complaints
@router.get("/", response_model=list[ComplaintResponse])
def get_all():
    return get_all_complaints()


# Get Complaint by Ticket ID
@router.get("/{ticket_id}", response_model=ComplaintResponse)
def get_complaint(ticket_id: str):
    complaint = get_complaint_by_id(ticket_id)

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail=f"Complaint {ticket_id} not found"
        )

    return complaint


# Update Complaint Status
@router.patch("/{ticket_id}/status", response_model=ComplaintResponse)
def update_status(
    ticket_id: str,
    status_data: ComplaintStatusUpdate
):
    complaint = update_complaint_status(
        ticket_id,
        status_data.status
    )

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail=f"Complaint {ticket_id} not found"
        )

    return complaint