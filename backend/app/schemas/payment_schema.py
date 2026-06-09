from pydantic import BaseModel

class PaymentCreate(BaseModel):

    invoice_id: int

    transaction_id: str

    amount: float

    payment_status: str