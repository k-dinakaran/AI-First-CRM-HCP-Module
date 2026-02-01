from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.db.database import Base

class HCP(Base):
    __tablename__ = "hcps"   # ✅ must match DB table name

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    hospital = Column(String)
    city = Column(String)

    # ✅ relationship with Interaction
    interactions = relationship("Interaction", back_populates="hcp")
