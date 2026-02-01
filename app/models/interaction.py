from sqlalchemy import Column, Integer, String, ForeignKey, Date, Boolean, Text, DateTime
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    # ✅ Correct Foreign Keys
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    hcp_id = Column(Integer, ForeignKey("hcps.id"), nullable=False)  # 🔥 FIXED

    interaction_type = Column(String(50), nullable=True)
    interaction_date = Column(Date, nullable=True)

    sentiment = Column(String(20), nullable=True)
    follow_up_required = Column(Boolean, default=False)
    follow_up_reason = Column(Text, nullable=True)

    outcomes = Column(Text, nullable=True)
    ai_extracted_data = Column(JSONB, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # ✅ Relationships
    user = relationship("User", back_populates="interactions")
    hcp = relationship("HCP", back_populates="interactions")
    materials_shared = relationship("MaterialShared", back_populates="interaction")