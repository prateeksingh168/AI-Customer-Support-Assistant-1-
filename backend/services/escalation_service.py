from datetime import datetime
from backend.data.dummy_data import escalations


def create_escalation(escalation_data):
    escalation_id = f"ESC{len(escalations) + 1:03d}"

    new_escalation = {
        "escalation_id": escalation_id,
        "customer_name": escalation_data.customer_name,
        "ticket_id": escalation_data.ticket_id,
        "reason": escalation_data.reason,
        "priority": escalation_data.priority,
        "status": "Escalated",
        "created_at": datetime.now()
    }

    escalations[escalation_id] = new_escalation

    return new_escalation


def get_escalation_by_id(escalation_id: str):
    return escalations.get(escalation_id)