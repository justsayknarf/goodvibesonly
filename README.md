# goodvibesonly

A simple REST API for sharing and managing good vibes! 🌟

## Features

- Create, read, update, and delete vibes
- RESTful API endpoints
- In-memory storage for quick development

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the application:
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

### `GET /`
Welcome message and API documentation

### `GET /vibes`
Get all vibes

### `GET /vibes/<id>`
Get a specific vibe by ID

### `POST /vibes`
Create a new vibe

**Request Body:**
```json
{
  "message": "Sending positive energy your way!",
  "author": "Jane Doe"
}
```

### `PUT /vibes/<id>`
Update an existing vibe

**Request Body:**
```json
{
  "message": "Updated message",
  "author": "Jane Doe"
}
```

### `DELETE /vibes/<id>`
Delete a vibe

## Example Usage

```bash
# Create a new vibe
curl -X POST http://localhost:5000/vibes \
  -H "Content-Type: application/json" \
  -d '{"message": "You are awesome!", "author": "Bob"}'

# Get all vibes
curl http://localhost:5000/vibes

# Get a specific vibe
curl http://localhost:5000/vibes/<vibe-id>

# Update a vibe
curl -X PUT http://localhost:5000/vibes/<vibe-id> \
  -H "Content-Type: application/json" \
  -d '{"message": "Updated vibe!"}'

# Delete a vibe
curl -X DELETE http://localhost:5000/vibes/<vibe-id>
```

## Response Format

All vibes have the following structure:
```json
{
  "id": "unique-uuid",
  "message": "Your positive message here",
  "author": "Author name",
  "created_at": "ISO timestamp",
  "updated_at": "ISO timestamp"
}
```