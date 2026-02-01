from sqlalchemy.orm import Session
from app.models.product import Product
from app.models.interaction import Interaction
from app.models.hcp import HCP
from app.models.material_shared import MaterialShared


def save_interaction(db: Session, payload: dict, user_id: int, hcp_id: int):
    """
    Save interaction with HCP, products, and materials to database.
    Return FULL structured data for frontend.
    """

    interaction_data = payload.get("interaction", {})
    products = payload.get("products", [])
    hcp_data = payload.get("hcp", {})

    # ✅ Extract AI data safely
    ai_data = interaction_data.get("ai_extracted_data", {})

    # ✅ Extract materials from AI data (where they're extracted by the AI)
    materials_shared = ai_data.get("materials_shared", [])

    # ================================
    # HCP SAVING LOGIC
    # ================================
    hcp_name = hcp_data.get("name") or ai_data.get("hcp_name")
    hospital = hcp_data.get("hospital") or ai_data.get("hospital")
    city = hcp_data.get("city") or ai_data.get("city")

    if hcp_name:
        # Check if HCP already exists by exact name match
        existing_hcp = db.query(HCP).filter(HCP.name == hcp_name).first()
        
        if existing_hcp:
            # Reuse existing HCP
            hcp_id = existing_hcp.id
            # Update hospital and city if provided
            if hospital:
                existing_hcp.hospital = hospital
            if city:
                existing_hcp.city = city
            db.flush()
        else:
            # Create new HCP record
            new_hcp = HCP(
                name=hcp_name,
                hospital=hospital,
                city=city
            )
            db.add(new_hcp)
            db.flush()
            hcp_id = new_hcp.id

    # ================================
    # PRODUCTS SAVING LOGIC
    # ================================
    product_objects = []
    for p in products:
        existing = db.query(Product).filter_by(name=p).first()
        if not existing:
            existing = Product(name=p)
            db.add(existing)
            db.flush()
        product_objects.append(existing)

    # ================================
    # INTERACTION SAVING LOGIC
    # ================================
    interaction = Interaction(
        user_id=user_id,
        hcp_id=hcp_id,
        interaction_type=interaction_data.get("interaction_type"),
        interaction_date=interaction_data.get("interaction_date"),
        sentiment=interaction_data.get("sentiment"),
        follow_up_required=interaction_data.get("follow_up_required", False),
        follow_up_reason=interaction_data.get("follow_up_reason"),
        outcomes=interaction_data.get("outcomes"),

        # ✅ Store FULL AI JSON (includes hospital, city, attendees, etc.)
        ai_extracted_data=ai_data,
    )

    db.add(interaction)
    db.flush()  # Flush to get the interaction.id
    db.commit()
    db.refresh(interaction)

    # ================================
    # MATERIALS SHARED SAVING LOGIC
    # ================================
    # Handle both list of strings and list of objects
    for material in materials_shared:
        if isinstance(material, dict):
            # Object format: {"name": "...", "type": "..."}
            material_name = material.get("name")
            material_type = material.get("type")
        else:
            # String format
            material_name = material
            material_type = None

        if material_name:
            material_record = MaterialShared(
                interaction_id=interaction.id,
                name=material_name,
                type=material_type
            )
            db.add(material_record)

    db.commit()

    # ================================
    # BUILD RESPONSE
    # ================================
    return {
        "id": interaction.id,
        "hcp_id": interaction.hcp_id,
        "hcp_name": hcp_name,
        "interaction_type": interaction.interaction_type,
        "interaction_date": str(interaction.interaction_date) if interaction.interaction_date else None,
        "address": f"{hospital or ''}, {city or ''}".strip(", ") if hospital or city else "",
        "attendees": ai_data.get("attendees", ""),
        "sentiment": interaction.sentiment,
        "topics_discussed": ai_data.get("topics_discussed", []),
        "products": products,
        "materials_shared": ai_data.get("materials_shared", []),  # Get from ai_data, not local variable
        "samples_distributed": ai_data.get("samples_distributed", []),
        "follow_up_required": interaction.follow_up_required,
        "follow_up_reason": interaction.follow_up_reason,
        "outcomes": interaction.outcomes,
        "raw_ai_data": ai_data,
    }