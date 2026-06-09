from pydantic import BaseModel
from datetime import date


class InvoiceCreate(BaseModel):

    vendor_name: str

    supplier_name: str

    product_details: str

    quantity: int

    price: float

    tax: float

    invoice_date: date

    due_date: date

    status: str


class InvoiceResponse(InvoiceCreate):

    id: int

    invoice_number: str

    total_amount: float

    class Config:
        from_attributes = True