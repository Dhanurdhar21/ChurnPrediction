"""
training/train_model.py
------------------------
Trains multiple ML models, evaluates them, selects the best one,
and saves it plus an evaluation report.

Models trained:
  - Logistic Regression
  - Random Forest
  - XGBoost

Usage (from repo root):
    python training/train_model.py
"""

import os
import sys
import json
import logging
import pickle
import warnings
import numpy as np
import pandas as pd

# Ensure project root is on path regardless of working directory
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score,
    f1_score, confusion_matrix, roc_auc_score
)

from preprocessing.preprocess import run_preprocessing

warnings.filterwarnings('ignore')

# ── Logging ────────────────────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s  %(levelname)-8s  %(message)s',
    datefmt='%H:%M:%S'
)
logger = logging.getLogger(__name__)

# ── Paths ──────────────────────────────────────────────────────────────────────
BASE_DIR     = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH    = os.path.join(BASE_DIR, 'data', 'churn_dataset.csv')
MODEL_DIR    = os.path.join(BASE_DIR, 'models')
MODEL_PATH   = os.path.join(MODEL_DIR, 'churn_model.pkl')
REPORT_PATH  = os.path.join(MODEL_DIR, 'evaluation_report.json')

os.makedirs(MODEL_DIR, exist_ok=True)


# ── Candidate models ──────────────────────────────────────────────────────────
def get_models():
    return {
        "Logistic Regression": LogisticRegression(
            max_iter=1000,
            random_state=42,
            class_weight='balanced'
        ),
        "Random Forest": RandomForestClassifier(
            n_estimators=200,
            max_depth=10,
            min_samples_split=5,
            random_state=42,
            n_jobs=-1
        ),
        "XGBoost": XGBClassifier(
            n_estimators=200,
            learning_rate=0.05,
            max_depth=6,
            subsample=0.8,
            colsample_bytree=0.8,
            eval_metric='logloss',
            random_state=42,
            use_label_encoder=False,
            verbosity=0
        )
    }


# ── Evaluation ─────────────────────────────────────────────────────────────────
def evaluate_model(model, X_test, y_test, model_name: str) -> dict:
    y_pred  = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]

    metrics = {
        "model":     model_name,
        "accuracy":  round(accuracy_score(y_test, y_pred), 4),
        "precision": round(precision_score(y_test, y_pred, zero_division=0), 4),
        "recall":    round(recall_score(y_test, y_pred, zero_division=0), 4),
        "f1_score":  round(f1_score(y_test, y_pred, zero_division=0), 4),
        "roc_auc":   round(roc_auc_score(y_test, y_proba), 4),
        "confusion_matrix": confusion_matrix(y_test, y_pred).tolist()
    }

    logger.info(
        f"[{model_name}]  Acc={metrics['accuracy']:.4f}  "
        f"Prec={metrics['precision']:.4f}  Rec={metrics['recall']:.4f}  "
        f"F1={metrics['f1_score']:.4f}  AUC={metrics['roc_auc']:.4f}"
    )
    return metrics


# ── Feature importance ─────────────────────────────────────────────────────────
def get_feature_importance(model, feature_names: list) -> dict:
    try:
        if hasattr(model, 'feature_importances_'):
            importances = model.feature_importances_
        elif hasattr(model, 'coef_'):
            importances = np.abs(model.coef_[0])
        else:
            return {}
        return {
            name: round(float(imp), 6)
            for name, imp in sorted(
                zip(feature_names, importances),
                key=lambda x: x[1], reverse=True
            )
        }
    except Exception:
        return {}


# ── Main training routine ──────────────────────────────────────────────────────
def train():
    logger.info("=" * 60)
    logger.info("  CHURN PREDICTION — MODEL TRAINING")
    logger.info("=" * 60)

    # 1. Preprocess data
    logger.info("Step 1: Preprocessing data ...")
    (X_train, X_test, y_train, y_test,
     scaler, encoders, feature_names) = run_preprocessing(DATA_PATH)

    logger.info(f"Training samples : {len(X_train)}")
    logger.info(f"Test samples     : {len(X_test)}")
    logger.info(f"Features         : {len(feature_names)}")

    # 2. Train all candidate models
    logger.info("\nStep 2: Training models ...")
    models   = get_models()
    results  = {}
    trained  = {}

    for name, model in models.items():
        logger.info(f"  Training: {name}")
        model.fit(X_train, y_train)
        results[name] = evaluate_model(model, X_test, y_test, name)
        trained[name] = model

    # 3. Select best model (by F1 score — good metric for imbalanced classes)
    best_name = max(results, key=lambda n: results[n]['f1_score'])
    best_model = trained[best_name]
    best_metrics = results[best_name]

    logger.info(f"\nStep 3: Best model selected → {best_name}")
    logger.info(f"  F1={best_metrics['f1_score']}  "
                f"AUC={best_metrics['roc_auc']}  "
                f"Accuracy={best_metrics['accuracy']}")

    # 4. Save the best model
    with open(MODEL_PATH, 'wb') as f:
        pickle.dump(best_model, f)
    logger.info(f"Step 4: Model saved to {MODEL_PATH}")

    # 5. Save evaluation report
    report = {
        "best_model": best_name,
        "best_metrics": best_metrics,
        "feature_importance": get_feature_importance(best_model, feature_names),
        "all_models": list(results.values()),
        "feature_names": feature_names
    }
    with open(REPORT_PATH, 'w') as f:
        json.dump(report, f, indent=2)
    logger.info(f"Step 5: Evaluation report saved to {REPORT_PATH}")

    logger.info("\nTraining complete! ✓")
    return best_model, best_metrics, feature_names


if __name__ == '__main__':
    train()
