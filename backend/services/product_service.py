from backend.data.dummy_data import products


def get_all_products():
    return list(products.values())


def get_product_by_id(product_id: str):
    return products.get(product_id)