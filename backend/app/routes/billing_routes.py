from fastapi import APIRouter
from sqlalchemy.orm import Session
from fastapi import Depends
from sqlalchemy import func

from app.database import get_db
from app.models.invoice import Invoice

router = APIRouter()


@router.get("/summary")
def billing_summary(
    db: Session = Depends(get_db)
):

    total_revenue = db.query(
        func.sum(Invoice.total_amount)
    ).scalar() or 0

    paid_amount = db.query(
        func.sum(Invoice.total_amount)
    ).filter(
        Invoice.status == "Paid"
    ).scalar() or 0

    pending_amount = db.query(
        func.sum(Invoice.total_amount)
    ).filter(
        Invoice.status == "Pending"
    ).scalar() or 0

    overdue_amount = db.query(
        func.sum(Invoice.total_amount)
    ).filter(
        Invoice.status == "Overdue"
    ).scalar() or 0

    total_invoices = db.query(
        Invoice
    ).count()

    return {
        "totalRevenue": total_revenue,
        "paidAmount": paid_amount,
        "pendingAmount": pending_amount,
        "overdueAmount": overdue_amount,
        "totalInvoices": total_invoices
    }