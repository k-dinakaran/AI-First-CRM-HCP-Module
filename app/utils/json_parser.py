import json
import re


def safe_json_parse(text: str):
    if not text:
        return None

    # Remove markdown blocks
    text = re.sub(r"```json|```", "", text).strip()

    # Extract first JSON object
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if not match:
        return None

    try:
        return json.loads(match.group())
    except Exception:
        return None