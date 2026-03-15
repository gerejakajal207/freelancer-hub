from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models  # noqa
from routers import auth, clients, projects, invoices, time_logs, analytics

Base.metadata.create_all(bind=engine)

app = FastAPI(title="FreelancerOS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(clients.router)
app.include_router(projects.router)
app.include_router(invoices.router)
app.include_router(time_logs.router)
app.include_router(analytics.router)

@app.get("/")
def root():
    return {"message": "FreelancerOS API running"}