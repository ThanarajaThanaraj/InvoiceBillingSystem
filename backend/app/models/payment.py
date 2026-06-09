from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import DateTime

from app.database import Base

class Payment(Base):

    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)

    invoice_id = Column(Integer)

    transaction_id = Column(String(100))

    amount = Column(Float)

    payment_status = Column(String(30))

    payment_date = Column(DateTime)