import json
from app.core.llm import llm
from app.agents.prompts import *

def run_llm(prompt: str):
    raw = llm.invoke(prompt).content.strip()

    # 🔧 Hard-stop at first JSON object
    if "{" in raw:
        raw = raw[raw.find("{"):]

    # 🔧 Remove everything after last closing brace
    if "}" in raw:
        raw = raw[: raw.rfind("}") + 1]

    return raw



def intent_tool(user_input: str):
    return run_llm(INTENT_PROMPT.format(user_input=user_input))


def extraction_tool(user_input: str):
    return run_llm(EXTRACTION_PROMPT.format(user_input=user_input))


def edit_tool(current_state: dict, user_input: str):
    return run_llm(
        EDIT_PROMPT.format(
            current_form_state=json.dumps(current_state),
            user_input=user_input
        )
    )


def validation_tool(form_state: dict):
    return run_llm(
        VALIDATION_PROMPT.format(
            form_state_json=json.dumps(form_state)
        )
    )


def persistence_tool(validated_state: dict):
    return run_llm(
        PERSISTENCE_PROMPT.format(
            validated_form_state=json.dumps(validated_state)
        )
    )