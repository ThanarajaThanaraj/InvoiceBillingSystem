from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session
from uuid import uuid4

from app.database import get_db
from app.models.invoice import Invoice
from app.schemas.invoice_schema import InvoiceCreate

router = APIRouter()


@router.get("/")
def home():
    return {
        "message": "Invoice API Running"
    }


@router.post("/create")
def create_invoice(
    invoice: InvoiceCreate,
    db: Session = Depends(get_db)
):

    total_amount = (
        invoice.quantity * invoice.price
    ) + invoice.tax

    invoice_number = (
        "INV-" + str(uuid4())[:8]
    )

    new_invoice = Invoice(
        invoice_number=invoice_number,
        vendor_name=invoice.vendor_name,
        supplier_name=invoice.supplier_name,
        product_details=invoice.product_details,
        quantity=invoice.quantity,
        price=invoice.price,
        tax=invoice.tax,
        total_amount=total_amount,
        invoice_date=invoice.invoice_date,
        due_date=invoice.due_date,
        status=invoice.status
    )

    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)

    return {
        "message": "Invoice Created",
        "invoice": new_invoice
    }


@router.get("/list")
def get_invoice_list(
    db: Session = Depends(get_db)
):

    invoices = db.query(
        Invoice
    ).all()

    return invoices


@router.get("/{invoice_id}")
def get_invoice(
    invoice_id: int,
    db: Session = Depends(get_db)
):

    invoice = db.query(
        Invoice
    ).filter(
        Invoice.id == invoice_id
    ).first()

    return invoice


@router.put("/update/{invoice_id}")
def update_invoice(
    invoice_id: int,
    invoice: InvoiceCreate,
    db: Session = Depends(get_db)
):

    existing_invoice = db.query(
        Invoice
    ).filter(
        Invoice.id == invoice_id
    ).first()

    existing_invoice.vendor_name = invoice.vendor_name
    existing_invoice.supplier_name = invoice.supplier_name
    existing_invoice.product_details = invoice.product_details
    existing_invoice.quantity = invoice.quantity
    existing_invoice.price = invoice.price
    existing_invoice.tax = invoice.tax
    existing_invoice.status = invoice.status

    existing_invoice.total_amount = (
        invoice.quantity * invoice.price
    ) + invoice.tax

    db.commit()

    return {
        "message": "Invoice Updated"
    }


@router.delete("/delete/{invoice_id}")
def delete_invoice(
    invoice_id: int,
    db: Session = Depends(get_db)
):

    invoice = db.query(
        Invoice
    ).filter(
        Invoice.id == invoice_id
    ).first()

    db.delete(invoice)

    db.commit()

    return {
        "message": "Invoice Deleted"
    }