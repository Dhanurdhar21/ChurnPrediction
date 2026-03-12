"""
api/app.py
-----------
Flask REST API for the Churn Prediction System.

Endpoints:
  GET  /health   → service health check
  POST /train    → trigger model training (uses dataset in data/)
  POST /predict  → predict churn for a customer record

Run from project root:
    python api/app.py
"""

import os
import sys
import json
import logging
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

# Ensure project root is on path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from utils.helpers import (
    load_model, clear_model_cache, get_risk_level
)
from preprocessing.preprocess import (
    preprocess_single_input, load_preprocessors
)

# ── Logging ────────────────────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s  %(levelname)-8s  %(message)s',
    datefmt='%H:%M:%S'
)
logger = logging.getLogger(__name__)

# ── App setup ─────────────────────────────────────────────────────────────────
app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from the React frontend

BASE_DIR    = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH   = os.path.join(BASE_DIR, 'data', 'churn_dataset.csv')
REPORT_PATH = os.path.join(BASE_DIR, 'models', 'evaluation_report.json')


# ── Health check ──────────────────────────────────────────────────────────────
@app.route('/health', methods=['GET'])
def health():
    """Quick service health check."""
    return jsonify({"status": "Backend running"}), 200


# ── Train endpoint ─────────────────────────────────────────────────────────────
@app.route('/train', methods=['POST'])
def train_model():
    """
    Triggers full model training pipeline.

    Optional JSON body:
        { "test_size": 0.2, "random_state": 42 }

    Returns training metrics for the best selected model.
    """
    try:
        body = request.get_json(silent=True) or {}
        test_size    = float(body.get('test_size', 0.2))
        random_state = int(body.get('random_state', 42))

        logger.info("Received /train request — starting training ...")

        # Import here to avoid circular import and to pick up latest source
        from training.train_model import train as run_training
        best_model, best_metrics, feature_names = run_training()
        clear_model_cache()   # flush loaded model so next predict uses new one

        # Load and return full evaluation report if available
        report = {}
        if os.path.exists(REPORT_PATH):
            with open(REPORT_PATH) as f:
                report = json.load(f)

        return jsonify({
            "status": "Training complete",
            "best_model": report.get("best_model", ""),
            "metrics":    report.get("best_metrics", best_metrics),
            "feature_names": feature_names,
            "all_models": report.get("all_models", [])
        }), 200

    except FileNotFoundError as e:
        logger.error(str(e))
        return jsonify({"error": str(e)}), 404
    except Exception as e:
        logger.exception("Training failed")
        return jsonify({"error": f"Training failed: {str(e)}"}), 500


# ── Predict endpoint ───────────────────────────────────────────────────────────
@app.route('/predict', methods=['POST'])
def predict():
    """
    Predict churn for a customer.

    Accepts two input formats:

    Format 1 — Raw feature array (must match training feature order):
        { "features": [619, 0, 42, 2, 0.0, 1, 1, 1, 101348.88] }

    Format 2 — Named fields (recommended):
        {
          "CreditScore": 619,
          "Geography": "France",
          "Gender": "Female",
          "Age": 42,
          "Tenure": 2,
          "Balance": 0.0,
          "NumOfProducts": 1,
          "HasCrCard": 1,
          "IsActiveMember": 1,
          "EstimatedSalary": 101348.88
        }

    Returns:
        {
            "churn_prediction": 1,
            "churn_probability": 0.78,
            "risk_level": "High"
        }
    """
    try:
        body = request.get_json(force=True)
        if not body:
            return jsonify({"error": "Empty request body"}), 400

        model = load_model()

        # ── Determine input format ─────────────────────────────────────────
        if 'features' in body:
            # Format 1: raw numeric array
            raw_features = body['features']
            if not isinstance(raw_features, list):
                return jsonify({"error": "'features' must be a list"}), 400
            if len(raw_features) == 0:
                return jsonify({"error": "'features' array is empty"}), 400
            for v in raw_features:
                if not isinstance(v, (int, float)):
                    return jsonify({"error": f"Non-numeric value in features: {v!r}"}), 400

            # Load expected feature count from saved preprocessor
            try:
                _, _, feature_names = load_preprocessors()
                n_expected = len(feature_names)
            except FileNotFoundError:
                n_expected = None

            if n_expected and len(raw_features) != n_expected:
                return jsonify({
                    "error": (
                        f"Expected {n_expected} features "
                        f"(got {len(raw_features)}). "
                        f"Feature order: {feature_names}"
                    )
                }), 400

            X = np.array(raw_features).reshape(1, -1)

        else:
            # Format 2: named dict — apply full preprocessing pipeline
            try:
                X = preprocess_single_input(body)
            except FileNotFoundError:
                return jsonify({
                    "error": (
                        "Preprocessor not found. "
                        "Train the model first: POST /train"
                    )
                }), 503

        # ── Run inference ──────────────────────────────────────────────────
        prediction  = int(model.predict(X)[0])
        probability = float(model.predict_proba(X)[0][1])
        risk_level  = get_risk_level(probability)

        logger.info(
            f"Prediction: {prediction}  "
            f"Probability: {probability:.4f}  "
            f"Risk: {risk_level}"
        )

        return jsonify({
            "churn_prediction":  prediction,
            "churn_probability": round(probability, 4),
            "risk_level":        risk_level
        }), 200

    except FileNotFoundError as e:
        return jsonify({
            "error": str(e),
            "hint": "Train the model first: POST /train"
        }), 503
    except Exception as e:
        logger.exception("Prediction failed")
        return jsonify({"error": f"Prediction failed: {str(e)}"}), 500


# ── Model info endpoint ───────────────────────────────────────────────────────
@app.route('/model/info', methods=['GET'])
def model_info():
    """Return the evaluation report for the currently trained model."""
    if not os.path.exists(REPORT_PATH):
        return jsonify({
            "error": "No trained model found. Run POST /train first."
        }), 404
    with open(REPORT_PATH) as f:
        report = json.load(f)
    return jsonify(report), 200


# ── Feature names endpoint ────────────────────────────────────────────────────
@app.route('/features', methods=['GET'])
def feature_names():
    """Return the list of feature names expected by the model."""
    try:
        _, _, names = load_preprocessors()
        return jsonify({"feature_names": names, "count": len(names)}), 200
    except FileNotFoundError:
        return jsonify({
            "error": "Preprocessor not found. Train the model first."
        }), 503


# ── Entry point ───────────────────────────────────────────────────────────────
if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'false').lower() == 'true'
    logger.info(f"Starting Churn Prediction API on http://127.0.0.1:{port}")
    app.run(host='0.0.0.0', port=port, debug=debug)
