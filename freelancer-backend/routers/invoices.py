from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from typing import List
import io
from database import get_db
from models import Invoice, InvoiceItem, Client
from schemas import InvoiceCreate, InvoiceUpdate, InvoiceOut
from routers.auth import get_current_user
from services.pdf_service import generate_invoice_pdf

router = APIRouter(prefix="/api/invoices", tags=["Invoices"])


@router.get("", response_model=List[InvoiceOut])
def get_invoices(token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    return db.query(Invoice).filter(Invoice.owner_id == user.id).order_by(Invoice.created_at.desc()).all()


@router.post("", response_model=InvoiceOut)
def create_invoice(payload: InvoiceCreate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    client = db.query(Client).filter(Client.id == payload.client_id, Client.owner_id == user.id).first()
    if not client: raise HTTPException(404, "Client not found")

    count = db.query(Invoice).filter(Invoice.owner_id == user.id).count()
    invoice_number = f"INV-{str(count + 1).zfill(3)}"

    subtotal = sum(i.quantity * i.rate for i in payload.items)
    tax_amount = subtotal * (payload.tax_pct or 0) / 100
    total = subtotal + tax_amount

    invoice = Invoice(
        owner_id=user.id,
        client_id=payload.client_id,
        project_id=payload.project_id,
        invoice_number=invoice_number,
        issue_date=payload.issue_date,
        due_date=payload.due_date,
        tax_pct=payload.tax_pct or 0,
        notes=payload.notes,
        subtotal=subtotal,
        tax_amount=tax_amount,
        total=total,
    )
    db.add(invoice)
    db.flush()

    for item in payload.items:
        db.add(InvoiceItem(
            invoice_id=invoice.id,
            description=item.description,
            quantity=item.quantity,
            rate=item.rate,
            amount=item.quantity * item.rate,
        ))

    db.commit()
    db.refresh(invoice)
    return invoice


@router.put("/{invoice_id}", response_model=InvoiceOut)
def update_invoice(invoice_id: int, payload: InvoiceUpdate, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    invoice = db.query(Invoice).filter(Invoice.id == invoice_id, Invoice.owner_id == user.id).first()
    if not invoice: raise HTTPException(404, "Invoice not found")
    for field, value in payload.model_dump(exclude_none=True).items():
        setattr(invoice, field, value)
    db.commit()
    db.refresh(invoice)
    return invoice


@router.delete("/{invoice_id}")
def delete_invoice(invoice_id: int, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    invoice = db.query(Invoice).filter(Invoice.id == invoice_id, Invoice.owner_id == user.id).first()
    if not invoice: raise HTTPException(404, "Invoice not found")
    db.delete(invoice)
    db.commit()
    return {"message": "Deleted"}


@router.get("/{invoice_id}/pdf")
def download_pdf(invoice_id: int, token: str, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    if not user: raise HTTPException(401, "Invalid token")
    invoice = db.query(Invoice).filter(Invoice.id == invoice_id, Invoice.owner_id == user.id).first()
    if not invoice: raise HTTPException(404, "Invoice not found")
    client = db.query(Client).filter(Client.id == invoice.client_id).first()
    pdf_bytes = generate_invoice_pdf(invoice, client, user)
    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={invoice.invoice_number}.pdf"}
    )