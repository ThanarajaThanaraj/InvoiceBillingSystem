from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import Date

from app.database import Base


class Invoice(Base):

    __tablename__ = "invoices"

    id = Column(Integer, primary_key=True, index=True)

    invoice_number = Column(String(100), unique=True)

    vendor_name = Column(String(200))

    supplier_name = Column(String(200))

    product_details = Column(String(500))

    quantity = Column(Integer)

    price = Column(Float)

    tax = Column(Float)

    total_amount = Column(Float)

    invoice_date = Column(Date)

    due_date = Column(Date)

    status = Column(String(50))