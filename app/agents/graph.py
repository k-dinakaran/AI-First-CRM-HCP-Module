from langgraph.graph import StateGraph
from app.agents.tools import *
from app.agents.state import CRMState
from app.utils.json_parser import safe_json_parse


def _clean_keys(d: dict):
    if not isinstance(d, dict):
        return {}
    return {str(k).strip(): v for k, v in d.items()}


def intent_node(state: CRMState):
    intent = intent_tool(state["user_input"])
    state["intent"] = intent.strip()
    return state


def extraction_node(state: CRMState):
    result = extraction_tool(state["user_input"])
    raw = safe_json_parse(result)

    if not raw:
        raise ValueError("Extraction failed: empty or invalid JSON from LLM")

    state["form_state"] = _clean_keys(raw)
    return state


def edit_node(state: CRMState):
    result = edit_tool(state["form_state"], state["user_input"])
    raw = safe_json_parse(result)
    state["form_state"] = _clean_keys(raw)
    return state


# ✅ REPLACED LLM VALIDATION WITH PYTHON VALIDATION
def validation_node(state: CRMState):
    data = state.get("form_state", {})

    print("🔍 INPUT TO VALIDATION:", data)

    # --- Normalize fields safely ---
    data.setdefault("hcp_name", None)
    data.setdefault("interaction_date", None)
    data.setdefault("interaction_type", None)

    # lists
    data["products"] = data.get("products") or []
    data["topics_discussed"] = data.get("topics_discussed") or []
    data["materials_shared"] = data.get("materials_shared") or []

    # sentiment normalization
    if data.get("sentiment") not in ["positive", "neutral", "negative"]:
        data["sentiment"] = "neutral"

    # follow-up logic
    if isinstance(data.get("follow_up_required"), bool) is False:
        data["follow_up_required"] = False

    if not data["follow_up_required"]:
        data["follow_up_reason"] = None
    else:
        if not data.get("follow_up_reason"):
            data["follow_up_reason"] = "Follow-up mentioned"

    state["validated_state"] = data

    print("✅ VALIDATED STATE:", data)

    return state


# ✅ OPTIONAL: YOU CAN KEEP LLM OR DO PYTHON PERSISTENCE
def persistence_node(state: CRMState):
    validated = state.get("validated_state")

    if not validated:
        raise ValueError("Persistence blocked: validated_state is empty")

    payload = {
        "interaction": {
            "interaction_date": validated.get("interaction_date"),
            "interaction_type": validated.get("interaction_type"),
            "sentiment": validated.get("sentiment"),
            "follow_up_required": validated.get("follow_up_required", False),
            "follow_up_reason": validated.get("follow_up_reason"),
            "notes": ", ".join(validated.get("topics_discussed", [])) if validated.get("topics_discussed") else None,
            "ai_extracted_data": validated
        },
        "products": validated.get("products", []),
        "materials": validated.get("materials_shared", [])
    }

    state["db_payload"] = payload
    return state


graph = StateGraph(CRMState)

graph.add_node("detect_intent", intent_node)
graph.add_node("extract_form", extraction_node)
graph.add_node("edit_form", edit_node)
graph.add_node("validate_form", validation_node)
graph.add_node("persist_db", persistence_node)

graph.set_entry_point("detect_intent")

graph.add_conditional_edges(
    "detect_intent",
    lambda s: "extract_form" if "log_interaction" in s["intent"] else "edit_form",
)

graph.add_edge("extract_form", "validate_form")
graph.add_edge("edit_form", "validate_form")
graph.add_edge("validate_form", "persist_db")

crm_graph = graph.compile()