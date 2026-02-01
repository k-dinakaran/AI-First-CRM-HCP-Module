import json
import re

def safe_json_parse(text: str):
    if not text:
        return {}

    # Try direct JSON
    try:
        return json.loads(text)
    except Exception:
        pass

    # Extract first JSON-like block
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if not match:
        print("❌ No JSON found in LLM output:")
        print(text)
        return {}

    json_str = match.group()

    # 🔧 Normalize Python → JSON
    json_str = json_str.replace("None", "null")
    json_str = json_str.replace("True", "true")
    json_str = json_str.replace("False", "false")

    try:
        return json.loads(json_str)
    except json.JSONDecodeError as e:
        print("❌ JSON parsing failed:")
        print(json_str)
        print(e)
        return {}