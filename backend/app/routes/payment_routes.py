from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db
from app.models.payment import Payment
from app.schemas.payment_schema import PaymentCreate

router = APIRouter()


@router.post("/create")
def create_payment(
    payment: PaymentCreate,
    db: Session = Depends(get_db)
):

    new_payment = Payment(
        invoice_id=payment.invoice_id,
        transaction_id=payment.transaction_id,
        amount=payment.amount,
        payment_status=payment.payment_status,
        payment_date=datetime.now()
    )

    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)

    return {
        "message": "Payment Created",
        "payment": new_payment
    }


@router.get("/list")
def get_payments(
    db: Session = Depends(get_db)
):
    return db.query(
        Payment
    ).all()