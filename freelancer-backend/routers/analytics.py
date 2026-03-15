from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from datetime import datetime
from database import get_db
from models import Invoice, Project, TimeLog
from schemas import AnalyticsSummary, MonthlyRevenue
from routers.auth import get_current_user

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])


@router.get("/summary", response_model=AnalyticsSummary)
def get_summary(token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")

    uid = user.id
    now = datetime.utcnow()

    total_earned = db.query(func.sum(Invoice.total)).filter(Invoice.owner_id == uid, Invoice.status == "paid").scalar() or 0
    this_month   = db.query(func.sum(Invoice.total)).filter(Invoice.owner_id == uid, Invoice.status == "paid", extract("month", Invoice.created_at) == now.month, extract("year", Invoice.created_at) == now.year).scalar() or 0
    unpaid       = db.query(func.sum(Invoice.total)).filter(Invoice.owner_id == uid, Invoice.status.in_(["sent", "draft"])).scalar() or 0
    overdue      = db.query(func.sum(Invoice.total)).filter(Invoice.owner_id == uid, Invoice.status == "overdue").scalar() or 0
    active_proj  = db.query(func.count(Project.id)).filter(Project.owner_id == uid, Project.status == "active").scalar() or 0
    bill_hours   = db.query(func.sum(TimeLog.hours)).filter(TimeLog.owner_id == uid, TimeLog.billable == True).scalar() or 0

    monthly = []
    for i in range(5, -1, -1):
        month_num = ((now.month - 1 - i) % 12) + 1
        year = now.year if (now.month - i) > 0 else now.year - 1
        val = db.query(func.sum(Invoice.total)).filter(
            Invoice.owner_id == uid, Invoice.status == "paid",
            extract("month", Invoice.created_at) == month_num,
            extract("year",  Invoice.created_at) == year,
        ).scalar() or 0
        monthly.append(MonthlyRevenue(month=datetime(year, month_num, 1).strftime("%b"), value=float(val)))

    return AnalyticsSummary(
        total_earned=float(total_earned), this_month=float(this_month),
        unpaid=float(unpaid), overdue=float(overdue),
        active_projects=int(active_proj), billable_hours=float(bill_hours),
        monthly_revenue=monthly,
    )