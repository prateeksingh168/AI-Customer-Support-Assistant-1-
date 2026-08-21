from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routes.orders import router as orders_router
from backend.routes.products import router as products_router
from backend.routes.complaints import router as complaints_router
from backend.routes.escalation import router as escalation_router


app = FastAPI(
    title="AI Customer Support Assistant API",
    description="Backend APIs for customer support, orders, complaints, products and human escalation.",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include API Routes
app.include_router(orders_router)
app.include_router(products_router)
app.include_router(complaints_router)
app.include_router(escalation_router)


# Home Endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Customer Support Assistant API",
        "status": "running"
    }


# Health Check Endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Backend is running successfully"
    }