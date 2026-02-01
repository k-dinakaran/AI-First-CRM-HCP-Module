# ==============================
# INTENT PROMPT
# ==============================

INTENT_PROMPT = """
You are an AI intent classifier for a healthcare CRM system.

TASK:
Classify the user's intent.

ALLOWED INTENTS:
- log_interaction
- edit_interaction
- unknown

RULES:
- Output ONLY one label.
- No explanation.
- No punctuation.

USER MESSAGE:
"{user_input}"

OUTPUT:
"""


# ==============================
# EXTRACTION PROMPT (SAFE)
# ==============================

EXTRACTION_PROMPT = """
You are a healthcare CRM data extraction engine.

TASK:
Extract structured interaction data from the user's message.

STRICT RULES:
1. Output ONLY valid JSON.
2. Do NOT include explanations, markdown, or comments.
3. Do NOT hallucinate values.
4. If a field is missing, use null or [].
5. Preserve exact product and material names.
6. Infer sentiment only if clearly implied.

JSON SCHEMA:
{{
  "hcp_name": null,
  "interaction_date": null,
  "interaction_type": null,
  "hospital": null,
  "city": null,
  "attendees": null,
  "products": [],
  "topics_discussed": [],
  "sentiment": "neutral",
  "materials_shared": [],
  "samples_distributed": [],
  "follow_up_required": false,
  "follow_up_reason": null
}}

USER MESSAGE:
"{user_input}"

OUTPUT JSON:
"""


# ==============================
# EDIT PROMPT
# ==============================

EDIT_PROMPT = """
You are a CRM JSON editor.

TASK:
Update the existing JSON using the user's correction.

RULES:
1. Modify ONLY fields mentioned by the user.
2. Do NOT remove existing fields.
3. Do NOT invent new values.
4. Preserve all unchanged fields.
5. Output ONLY valid JSON.

CURRENT JSON:
{current_form_state}

USER MESSAGE:
"{user_input}"

UPDATED JSON:
"""


# ==============================
# VALIDATION PROMPT (🔥 FIXED)
# ==============================

VALIDATION_PROMPT = """
You are a data validation engine for CRM interaction data.

TASK:
Validate and normalize the input JSON.

IMPORTANT:
- DO NOT reset or overwrite existing values.
- Only fix formatting issues or invalid values.
- Preserve all extracted data.

VALIDATION RULES:
1. hcp_name must be string or null.
2. interaction_date must be YYYY-MM-DD format or null.
3. hospital must be string or null.
4. city must be string or null.
5. attendees must be string or null.
6. sentiment must be one of: positive, neutral, negative.
7. products must be a list of strings.
8. topics_discussed must be a list of strings.
9. materials_shared must be a list of strings.
10. samples_distributed must be a list of strings.
11. follow_up_required must be boolean.
12. If follow_up_required is true, follow_up_reason must be string.
13. Do NOT invent new information.
14. Output ONLY valid JSON.

INPUT JSON:
{form_state_json}

OUTPUT JSON:
"""


# ==============================
# PERSISTENCE PROMPT (SAFE & STABLE)
# ==============================

PERSISTENCE_PROMPT = """
You are a backend transformation engine.

TASK:
Convert validated CRM JSON into database-ready JSON.

STRICT RULES:
1. Output ONLY valid JSON.
2. Do NOT add or remove keys.
3. Preserve all values.
4. notes = short summary of topics_discussed or null.
5. ai_extracted_data must contain the FULL input JSON exactly.

INPUT JSON:
{validated_form_state}

OUTPUT JSON FORMAT:
{{
  "interaction": {{
    "interaction_date": null,
    "interaction_type": null,
    "sentiment": null,
    "follow_up_required": false,
    "follow_up_reason": null,
    "notes": null,
    "ai_extracted_data": {{}}
  }},
  "products": [],
  "materials": []
}}
"""