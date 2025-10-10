from flask import Flask, jsonify, request
from datetime import datetime
import uuid

app = Flask(__name__)

# In-memory storage for vibes
vibes_db = {}


@app.route('/')
def home():
    return jsonify({
        "message": "Welcome to GoodVibesOnly API!",
        "endpoints": {
            "GET /vibes": "Get all vibes",
            "GET /vibes/<id>": "Get a specific vibe",
            "POST /vibes": "Create a new vibe",
            "PUT /vibes/<id>": "Update a vibe",
            "DELETE /vibes/<id>": "Delete a vibe"
        }
    })


@app.route('/vibes', methods=['GET'])
def get_vibes():
    """Get all vibes"""
    return jsonify({
        "vibes": list(vibes_db.values()),
        "count": len(vibes_db)
    }), 200


@app.route('/vibes/<vibe_id>', methods=['GET'])
def get_vibe(vibe_id):
    """Get a specific vibe by ID"""
    vibe = vibes_db.get(vibe_id)
    if not vibe:
        return jsonify({"error": "Vibe not found"}), 404
    return jsonify(vibe), 200


@app.route('/vibes', methods=['POST'])
def create_vibe():
    """Create a new vibe"""
    data = request.get_json()
    
    if not data or 'message' not in data:
        return jsonify({"error": "Message is required"}), 400
    
    vibe_id = str(uuid.uuid4())
    vibe = {
        "id": vibe_id,
        "message": data['message'],
        "author": data.get('author', 'Anonymous'),
        "created_at": datetime.utcnow().isoformat(),
        "updated_at": datetime.utcnow().isoformat()
    }
    
    vibes_db[vibe_id] = vibe
    return jsonify(vibe), 201


@app.route('/vibes/<vibe_id>', methods=['PUT'])
def update_vibe(vibe_id):
    """Update an existing vibe"""
    vibe = vibes_db.get(vibe_id)
    if not vibe:
        return jsonify({"error": "Vibe not found"}), 404
    
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    # Update fields
    if 'message' in data:
        vibe['message'] = data['message']
    if 'author' in data:
        vibe['author'] = data['author']
    vibe['updated_at'] = datetime.utcnow().isoformat()
    
    vibes_db[vibe_id] = vibe
    return jsonify(vibe), 200


@app.route('/vibes/<vibe_id>', methods=['DELETE'])
def delete_vibe(vibe_id):
    """Delete a vibe"""
    vibe = vibes_db.get(vibe_id)
    if not vibe:
        return jsonify({"error": "Vibe not found"}), 404
    
    del vibes_db[vibe_id]
    return jsonify({"message": "Vibe deleted successfully"}), 200


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
