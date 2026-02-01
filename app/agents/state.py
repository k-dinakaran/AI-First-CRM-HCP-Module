from typing import TypedDict, Optional, Dict, Any

class CRMState(TypedDict):
    user_input: str
    intent: Optional[str]
    form_state: Optional[Dict[str, Any]]
    validated_state: Optional[Dict[str, Any]]
    db_payload: Optional[Dict[str, Any]]