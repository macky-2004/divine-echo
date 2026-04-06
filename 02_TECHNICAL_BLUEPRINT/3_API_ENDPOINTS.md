# API Endpoints (The Digital Doorways)

Below are the digital doorways defining the interaction between the React frontend and the Supabase PostgreSQL backend.

## 1. Fetching "The Fresh Anointing" (Today's Verse)
**Endpoint / Method:** `GET /rest/v1/daily_manna`
**Function:** Retrieves the specific spiritual nourishment for the current calendar day natively utilizing Supabase's auto-generated REST API.

**Query Parameters:**
- `date=eq.{YYYY-MM-DD}`: The exact date to fetch.
- `select=*`: Fetch all columns (verse, explanation, prayer).

**Response Excerpt (Success):**
```json
[
  {
    "id": "uuid",
    "date": "2026-03-31",
    "verse": "\"Before I formed you in the womb I knew you...\" — Jeremiah 1:5",
    "explanation": "A reminder of your sacred calling to guide young hearts.",
    "prayer": "Lord, grant me the wisdom to see every child as a vessel of Your eternal light."
  }
]
```

## 2. Searching "The Creative Covenant" (The Workshop)
**Endpoint / Method:** `GET /rest/v1/story_workshop`
**Function:** An engineered full-text search querying for lesson plans, scripture references, and craft steps within the database.

**Query Parameters:**
- `select=*`: Fetch the complete lesson details.
- `story_name=ilike.*{query}*` (Simple Match via REST parameter) 
- *(Alternatively, for high scale, a remote procedure call (RPC) endpoint `POST /rest/v1/rpc/search_workshop` can be utilized to hit the `search_vector` GIN index for lightning-fast full-text querying).*

**Response Excerpt (Success):**
```json
[
  {
    "id": "uuid",
    "story_name": "Ruth and Boaz",
    "scripture_ref": "Ruth 1:1-22",
    "craft_steps_json": {
      "idea": "The Grain Field Diorama",
      "materials": ["Cardboard", "wheat stalks", "glue"],
      "steps": ["Draw the field", "Attach the stalks..."]
    },
    "memory_verse": "Thy people shall be my people, and thy God my God. - Ruth 1:16",
    "verse_craft_idea": "The Covenant Bookmark"
  }
]
```
