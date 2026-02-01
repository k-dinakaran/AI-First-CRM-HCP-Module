import sys
from app.agents.prompts import EXTRACTION_PROMPT, PERSISTENCE_PROMPT

try:
    f1 = EXTRACTION_PROMPT.format(user_input="test")
    print("SUCCESS: EXTRACTION_PROMPT formatted")
    
    # Validation uses form_state_json
    # f2 = VALIDATION_PROMPT.format(form_state_json="{}")
    
    # Persistence uses validated_form_state
    f3 = PERSISTENCE_PROMPT.format(validated_form_state="{}")
    print("SUCCESS: PERSISTENCE_PROMPT formatted")
    
except Exception as e:
    print(f"FAILURE: {e}")
    sys.exit(1)
