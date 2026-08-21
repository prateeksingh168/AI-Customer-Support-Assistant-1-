## 🔧 Backend API Documentation

The backend of the AI Customer Support Assistant is built using **Python** and **FastAPI**.

The backend provides APIs for:

- Order status checking
- Product information
- Complaint registration and tracking
- Complaint status updates
- Human support escalation
- Input validation and error handling

### ▶️ Run the Backend

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn backend.main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 📦 Orders API

### Get Order Details

```http
GET /orders/{order_id}
```

Example:

```text
GET /orders/ORD001
```

---

## 🛍️ Products API

### Get All Products

```http
GET /products/
```

### Get Product by ID

```http
GET /products/{product_id}
```

Example:

```text
GET /products/PROD001
```

---

## 📝 Complaints API

### Create a Complaint

```http
POST /complaints/
```

Example request:

```json
{
  "customer_name": "Lucky Tripathi",
  "order_id": "ORD001",
  "subject": "Product Damaged",
  "description": "The product was damaged when delivered."
}
```

### Get All Complaints

```http
GET /complaints/
```

This API can be used by the admin or support team to view all customer complaints.

### Get Complaint by Ticket ID

```http
GET /complaints/{ticket_id}
```

Example:

```text
GET /complaints/CMP001
```

### Update Complaint Status

```http
PATCH /complaints/{ticket_id}/status
```

Example request:

```json
{
  "status": "In Progress"
}
```

Allowed complaint statuses:

```text
Open
In Progress
Resolved
Closed
```

---

## 👨‍💼 Human Support Escalation API

### Create an Escalation

```http
POST /escalate/
```

Example request:

```json
{
  "customer_name": "Lucky Tripathi",
  "ticket_id": "CMP001",
  "reason": "Issue was not resolved",
  "priority": "High"
}
```

Allowed priorities:

```text
Low
Medium
High
Urgent
```

### Get Escalation Details

```http
GET /escalate/{escalation_id}
```

Example:

```text
GET /escalate/ESC001
```

---

## ❤️ Health Check API

```http
GET /health
```

Example response:

```json
{
  "status": "healthy",
  "message": "Backend is running successfully"
}
```

---

## ⚠️ Error Handling

The backend handles common errors such as invalid IDs and invalid input.

### 404 Not Found

Returned when an order, product, complaint, or escalation ID does not exist.

### 422 Validation Error

Returned when an invalid complaint status or escalation priority is provided.

---

## 📁 Backend Structure

```text
backend/
├── data/
│   └── dummy_data.py
├── routes/
│   ├── orders.py
│   ├── products.py
│   ├── complaints.py
│   └── escalation.py
├── schemas/
│   ├── order.py
│   ├── product.py
│   ├── complaint.py
│   └── escalation.py
├── services/
│   ├── order_service.py
│   ├── product_service.py
│   ├── complaint_service.py
│   └── escalation_service.py
└── main.py
```

## 🚀 Backend Features Completed

- ✅ Order status checking
- ✅ Product information APIs
- ✅ Complaint creation
- ✅ Complaint tracking
- ✅ Get all complaints
- ✅ Complaint status updates
- ✅ Complaint status validation
- ✅ Human support escalation
- ✅ Escalation priority validation
- ✅ Error handling
- ✅ Health check API