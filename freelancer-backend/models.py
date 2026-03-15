from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class User(Base):
    __tablename__ = "users"

    id              = Column(Integer, primary_key=True, index=True)
    first_name      = Column(String(100))
    last_name       = Column(String(100))
    email           = Column(String(255), unique=True, index=True)
    hashed_password = Column(String(255))
    phone           = Column(String(50))
    country         = Column(String(100))
    bio             = Column(Text)
    hourly_rate     = Column(Float, default=0)
    created_at      = Column(DateTime, server_default=func.now())

    clients   = relationship("Client",  back_populates="owner")
    projects  = relationship("Project", back_populates="owner")
    invoices  = relationship("Invoice", back_populates="owner")
    time_logs = relationship("TimeLog", back_populates="owner")


class Client(Base):
    __tablename__ = "clients"

    id         = Column(Integer, primary_key=True, index=True)
    owner_id   = Column(Integer, ForeignKey("users.id"))
    name       = Column(String(200))
    email      = Column(String(255))
    phone      = Column(String(50))
    location   = Column(String(200))
    notes      = Column(Text)
    status     = Column(String(20), default="active")
    created_at = Column(DateTime, server_default=func.now())

    owner    = relationship("User",    back_populates="clients")
    projects = relationship("Project", back_populates="client")
    invoices = relationship("Invoice", back_populates="client")


class Project(Base):
    __tablename__ = "projects"

    id         = Column(Integer, primary_key=True, index=True)
    owner_id   = Column(Integer, ForeignKey("users.id"))
    client_id  = Column(Integer, ForeignKey("clients.id"))
    name       = Column(String(255))
    status     = Column(String(20), default="lead")
    priority   = Column(String(10), default="low")
    budget     = Column(Float, default=0)
    spent      = Column(Float, default=0)
    due_date   = Column(String(20))
    created_at = Column(DateTime, server_default=func.now())

    owner     = relationship("User",    back_populates="projects")
    client    = relationship("Client",  back_populates="projects")
    invoices  = relationship("Invoice", back_populates="project")
    time_logs = relationship("TimeLog", back_populates="project")


class Invoice(Base):
    __tablename__ = "invoices"

    id             = Column(Integer, primary_key=True, index=True)
    owner_id       = Column(Integer, ForeignKey("users.id"))
    client_id      = Column(Integer, ForeignKey("clients.id"))
    project_id     = Column(Integer, ForeignKey("projects.id"), nullable=True)
    invoice_number = Column(String(50))
    status         = Column(String(20), default="draft")
    issue_date     = Column(String(20))
    due_date       = Column(String(20))
    tax_pct        = Column(Float, default=0)
    notes          = Column(Text)
    subtotal       = Column(Float, default=0)
    tax_amount     = Column(Float, default=0)
    total          = Column(Float, default=0)
    created_at     = Column(DateTime, server_default=func.now())

    owner   = relationship("User",    back_populates="invoices")
    client  = relationship("Client",  back_populates="invoices")
    project = relationship("Project", back_populates="invoices")
    items   = relationship("InvoiceItem", back_populates="invoice", cascade="all, delete")


class InvoiceItem(Base):
    __tablename__ = "invoice_items"

    id          = Column(Integer, primary_key=True, index=True)
    invoice_id  = Column(Integer, ForeignKey("invoices.id"))
    description = Column(String(500))
    quantity    = Column(Float, default=1)
    rate        = Column(Float, default=0)
    amount      = Column(Float, default=0)

    invoice = relationship("Invoice", back_populates="items")


class TimeLog(Base):
    __tablename__ = "time_logs"

    id         = Column(Integer, primary_key=True, index=True)
    owner_id   = Column(Integer, ForeignKey("users.id"))
    project_id = Column(Integer, ForeignKey("projects.id"))
    task       = Column(String(300))
    hours      = Column(Float)
    date       = Column(String(20))
    billable   = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())

    owner   = relationship("User",    back_populates="time_logs")
    project = relationship("Project", back_populates="time_logs")