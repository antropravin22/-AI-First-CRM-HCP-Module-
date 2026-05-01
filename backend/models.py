from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import datetime

# Create SQLite database
DATABASE_URL = "sqlite:///./crm_hcp.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Define the Interaction Table
class Interaction(Base):
    __tablename__ = "interactions"
    id = Column(Integer, primary_key=True, index=True)
    hcp_name = Column(String(100))
    interaction_type = Column(String(50))
    notes = Column(Text)
    ai_summary = Column(Text)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

# Create the table in the database
Base.metadata.create_all(bind=engine)