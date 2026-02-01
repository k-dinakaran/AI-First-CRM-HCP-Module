from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import SessionLocal
from app.agents.graph import crm_graph
from app.services.interaction_service import save_interaction

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/log")
def log_interaction(
    user_input: str,
    user_id: int,
    hcp_id: int,
    db: Session = Depends(get_db)
):
    # 1️⃣ Send user input to AI graph
    state = {"user_input": user_input}
    result = crm_graph.invoke(state)

    # 2️⃣ Validate AI output
    if not isinstance(result, dict) or "db_payload" not in result or not result["db_payload"]:
        return {
            "status": "error",
            "message": "AI failed to generate valid JSON"
        }

    db_payload = result["db_payload"]

    # 3️⃣ Save interaction in DB
    saved_data = save_interaction(db, db_payload, user_id, hcp_id)
    
    print(f"🔍 SAVED DATA: {saved_data}")
    print(f"📤 RESPONSE PAYLOAD: {{'status': 'success', 'interaction': saved_data}}")

    return {
        "status": "success",
        "interaction": saved_data
    }
