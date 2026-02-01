from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.database import Base


class MaterialShared(Base):
    __tablename__ = "materials_shared"

    id = Column(Integer, primary_key=True, index=True)
    interaction_id = Column(Integer, ForeignKey("interactions.id"), nullable=False)
    name = Column(String(255), nullable=False)
    type = Column(String(100), nullable=True)

    # ✅ Relationships
    interaction = relationship("Interaction", back_populates="materials_shared")
