from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# flask Cors permite que a porta html acesse a porta python, mesmo sendo diferentes.
CORS(app)


@app.route('/api/status', methods=['GET'])
def obter_status():
    return jsonify(
        {
            "status": "online",
            "servidor": "Micro Api Flask",
            "cidade": "Garopaba-Sc"
        }
    )

if __name__ == "__main__":
    app.run(port=5000, debug=True)


    