from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine
from app.database import Base

from app.routes.invoice_routes import router
from app.routes.billing_routes import router as billing_router
from app.models.payment import Payment
from app.routes.payment_routes import router as payment_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Invoice Billing API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    router,
    prefix="/invoice",
    tags=["Invoice"]
)
app.include_router(
    billing_router,
    prefix="/billing",
    tags=["Billing"]
)
app.include_router(
    payment_router,
    prefix="/payment",
    tags=["Payments"]
)

@app.get("/")
def root():
    return {
        "message": "Backend Running Successfully"
    }