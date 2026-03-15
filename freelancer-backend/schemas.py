from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


class RegisterRequest(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    password: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserOut(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: str
    phone: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None
    hourly_rate: float
    created_at: datetime
    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None
    hourly_rate: Optional[float] = None


class ClientCreate(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    status: Optional[str] = "active"

class ClientUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    status: Optional[str] = None

class ClientOut(BaseModel):
    id: int
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    status: str
    created_at: datetime
    class Config:
        from_attributes = True


class ProjectCreate(BaseModel):
    client_id: int
    name: str
    status: Optional[str] = "lead"
    priority: Optional[str] = "low"
    budget: Optional[float] = 0
    due_date: Optional[str] = None

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    budget: Optional[float] = None
    spent: Optional[float] = None
    due_date: Optional[str] = None

class ProjectOut(BaseModel):
    id: int
    client_id: int
    name: str
    status: str
    priority: str
    budget: float
    spent: float
    due_date: Optional[str] = None
    created_at: datetime
    class Config:
        from_attributes = True


class InvoiceItemCreate(BaseModel):
    description: str
    quantity: float = 1
    rate: float

class InvoiceItemOut(BaseModel):
    id: int
    description: str
    quantity: float
    rate: float
    amount: float
    class Config:
        from_attributes = True

class InvoiceCreate(BaseModel):
    client_id: int
    project_id: Optional[int] = None
    issue_date: Optional[str] = None
    due_date: Optional[str] = None
    tax_pct: Optional[float] = 0
    notes: Optional[str] = None
    items: List[InvoiceItemCreate]

class InvoiceUpdate(BaseModel):
    status: Optional[str] = None
    issue_date: Optional[str] = None
    due_date: Optional[str] = None
    tax_pct: Optional[float] = None
    notes: Optional[str] = None

class InvoiceOut(BaseModel):
    id: int
    client_id: int
    project_id: Optional[int] = None
    invoice_number: str
    status: str
    issue_date: Optional[str] = None
    due_date: Optional[str] = None
    tax_pct: float
    notes: Optional[str] = None
    subtotal: float
    tax_amount: float
    total: float
    items: List[InvoiceItemOut]
    created_at: datetime
    class Config:
        from_attributes = True


class TimeLogCreate(BaseModel):
    project_id: int
    task: Optional[str] = None
    hours: float
    date: Optional[str] = None
    billable: Optional[bool] = True

class TimeLogUpdate(BaseModel):
    task: Optional[str] = None
    hours: Optional[float] = None
    date: Optional[str] = None
    billable: Optional[bool] = None

class TimeLogOut(BaseModel):
    id: int
    project_id: int
    task: Optional[str] = None
    hours: float
    date: Optional[str] = None
    billable: bool
    created_at: datetime
    class Config:
        from_attributes = True


class MonthlyRevenue(BaseModel):
    month: str
    value: float

class AnalyticsSummary(BaseModel):
    total_earned: float
    this_month: float
    unpaid: float
    overdue: float
    active_projects: int
    billable_hours: float
    monthly_revenue: List[MonthlyRevenue]