"""
utils/helpers.py
-----------------
Utility functions: risk classification, input validation, model loading.
"""

import os
import pickle
import logging

logger = logging.getLogger(__name__)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, 'models', 'churn_model.pkl')

# ── Cached model reference (loaded once per process) ──────────────────────────
_MODEL_CACHE = None


def get_risk_level(probability: float) -> str:
    """
    Classify churn probability into named risk tiers.

      Low Risk    : probability < 0.40
      Medium Risk : 0.40 ≤ probability < 0.70
      High Risk   : probability ≥ 0.70
    """
    if probability >= 0.70:
        return "High"
    elif probability >= 0.40:
        return "Medium"
    else:
        return "Low"


def load_model(model_path: str = MODEL_PATH):
    """
    Load the trained model from disk, caching it in memory.

    Raises FileNotFoundError if the model has not been trained yet.
    """
    global _MODEL_CACHE
    if _MODEL_CACHE is not None:
        return _MODEL_CACHE

    if not os.path.exists(model_path):
        raise FileNotFoundError(
            f"Trained model not found at '{model_path}'. "
            "Please run:  python training/train_model.py"
        )

    logger.info(f"Loading model from {model_path}")
    with open(model_path, 'rb') as f:
        _MODEL_CACHE = pickle.load(f)
    logger.info("Model loaded successfully.")
    return _MODEL_CACHE


def clear_model_cache():
    """Flush the in-memory model cache (useful after retraining)."""
    global _MODEL_CACHE
    _MODEL_CACHE = None
    logger.info("Model cache cleared.")


def validate_feature_input(features: list, expected_length: int = None) -> None:
    """
    Validate that a raw features list is suitable for prediction.

    Raises:
        ValueError: if the input is invalid.
    """
    if not isinstance(features, list):
        raise ValueError("'features' must be a JSON array.")
    if len(features) == 0:
        raise ValueError("'features' list must not be empty.")
    if expected_length and len(features) != expected_length:
        raise ValueError(
            f"Expected {expected_length} features, got {len(features)}."
        )
    for val in features:
        if not isinstance(val, (int, float)):
            raise ValueError(
                f"All feature values must be numeric. Got: {val!r}"
            )


def validate_dict_input(data: dict, feature_names: list) -> None:
    """
    Validate that a dict-style input contains all required feature keys.
    """
    missing = [k for k in feature_names if k not in data]
    if missing:
        raise ValueError(f"Missing feature keys: {missing}")
