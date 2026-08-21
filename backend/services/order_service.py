from backend.data.dummy_data import orders


def get_order_by_id(order_id: str):
    return orders.get(order_id)