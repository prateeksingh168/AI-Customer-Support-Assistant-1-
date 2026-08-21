from datetime import datetime
from backend.data.dummy_data import complaints


def create_complaint(complaint_data):
    ticket_id = f"CMP{len(complaints) + 1:03d}"

    new_complaint = {
        "ticket_id": ticket_id,
        "customer_name": complaint_data.customer_name,
        "order_id": complaint_data.order_id,
        "subject": complaint_data.subject,
        "description": complaint_data.description,
        "status": "Open",
        "created_at": datetime.now()
    }

    complaints[ticket_id] = new_complaint

    return new_complaint


def get_complaint_by_id(ticket_id: str):
    return complaints.get(ticket_id)

def update_complaint_status(ticket_id: str, status: str):
    complaint = complaints.get(ticket_id)

    if not complaint:
        return None

    complaint["status"] = status

    return complaint

def get_all_complaints():
    return list(complaints.values())