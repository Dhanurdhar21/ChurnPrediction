"""
preprocessing/preprocess.py
----------------------------
Data preprocessing pipeline for the Churn Prediction System.

Handles:
- Loading CSV data
- Removing duplicates and irrelevant columns
- Handling missing values
- Encoding categorical variables
- Feature scaling
- Train-test split
- Class imbalance correction (SMOTE)
"""

import os
import logging
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from imblearn.over_sampling import SMOTE
import pickle

logger = logging.getLogger(__name__)

# Columns to drop — identifiers that carry no predictive signal
DROP_COLUMNS = ['RowNumber', 'CustomerId', 'Surname']

# Target column
TARGET_COLUMN = 'Exited'

# Categorical columns that need encoding
CATEGORICAL_COLUMNS = ['Geography', 'Gender']

# Paths for saving preprocessor artefacts alongside the model
PREPROCESSOR_DIR = os.path.join(os.path.dirname(__file__), '..', 'models')
SCALER_PATH = os.path.join(PREPROCESSOR_DIR, 'scaler.pkl')
ENCODER_PATH = os.path.join(PREPROCESSOR_DIR, 'label_encoders.pkl')
FEATURE_NAMES_PATH = os.path.join(PREPROCESSOR_DIR, 'feature_names.pkl')


def load_data(csv_path: str) -> pd.DataFrame:
    """Load the CSV dataset and return a DataFrame."""
    logger.info(f"Loading dataset from: {csv_path}")
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Dataset not found at: {csv_path}")
    df = pd.read_csv(csv_path)
    logger.info(f"Dataset loaded: {df.shape[0]} rows, {df.shape[1]} columns")
    return df


def clean_data(df: pd.DataFrame) -> pd.DataFrame:
    """Remove duplicates, irrelevant columns, and handle missing values."""
    # Drop identifier columns
    existing_drop = [c for c in DROP_COLUMNS if c in df.columns]
    df = df.drop(columns=existing_drop, errors='ignore')
    logger.info(f"Dropped identifier columns: {existing_drop}")

    # Remove duplicate rows
    n_before = len(df)
    df = df.drop_duplicates()
    logger.info(f"Removed {n_before - len(df)} duplicate rows")

    # Handle missing values — numeric: median, categorical: mode
    for col in df.columns:
        if df[col].isnull().sum() > 0:
            if df[col].dtype in [np.float64, np.int64]:
                df[col].fillna(df[col].median(), inplace=True)
            else:
                df[col].fillna(df[col].mode()[0], inplace=True)
            logger.info(f"Filled missing values in column '{col}'")

    return df


def encode_features(df: pd.DataFrame, fit: bool = True,
                    encoders: dict = None) -> tuple[pd.DataFrame, dict]:
    """
    Label-encode categorical columns.

    Args:
        df:       Input DataFrame (must include CATEGORICAL_COLUMNS).
        fit:      If True, fit new encoders and return them.
                  If False, use provided encoders (inference mode).
        encoders: Pre-fitted encoders dict (used when fit=False).

    Returns:
        (encoded_df, encoders_dict)
    """
    if encoders is None:
        encoders = {}

    for col in CATEGORICAL_COLUMNS:
        if col not in df.columns:
            continue
        le = encoders.get(col, LabelEncoder())
        if fit:
            df[col] = le.fit_transform(df[col].astype(str))
            encoders[col] = le
        else:
            # Handle unseen labels gracefully
            known_classes = list(le.classes_)
            df[col] = df[col].astype(str).map(
                lambda x: x if x in known_classes else known_classes[0]
            )
            df[col] = le.transform(df[col])

    return df, encoders


def split_features_target(df: pd.DataFrame):
    """Split DataFrame into features (X) and target (y)."""
    if TARGET_COLUMN not in df.columns:
        raise ValueError(f"Target column '{TARGET_COLUMN}' not found in dataset")
    X = df.drop(columns=[TARGET_COLUMN])
    y = df[TARGET_COLUMN]
    return X, y


def scale_features(X: pd.DataFrame, fit: bool = True,
                   scaler: StandardScaler = None):
    """
    Standard-scale numeric features.

    Returns:
        (X_scaled_array, fitted_scaler)
    """
    if scaler is None:
        scaler = StandardScaler()

    if fit:
        X_scaled = scaler.fit_transform(X)
    else:
        X_scaled = scaler.transform(X)

    return X_scaled, scaler


def apply_smote(X, y, random_state: int = 42):
    """Balance classes using SMOTE oversampling."""
    logger.info(f"Class distribution before SMOTE: {dict(pd.Series(y).value_counts())}")
    smote = SMOTE(random_state=random_state)
    X_resampled, y_resampled = smote.fit_resample(X, y)
    logger.info(f"Class distribution after SMOTE: {dict(pd.Series(y_resampled).value_counts())}")
    return X_resampled, y_resampled


def save_preprocessors(scaler, encoders, feature_names):
    """Persist scaler, encoders, and feature names to disk."""
    os.makedirs(PREPROCESSOR_DIR, exist_ok=True)
    with open(SCALER_PATH, 'wb') as f:
        pickle.dump(scaler, f)
    with open(ENCODER_PATH, 'wb') as f:
        pickle.dump(encoders, f)
    with open(FEATURE_NAMES_PATH, 'wb') as f:
        pickle.dump(feature_names, f)
    logger.info("Preprocessor artefacts saved.")


def load_preprocessors():
    """Load scaler, encoders, and feature names from disk."""
    with open(SCALER_PATH, 'rb') as f:
        scaler = pickle.load(f)
    with open(ENCODER_PATH, 'rb') as f:
        encoders = pickle.load(f)
    with open(FEATURE_NAMES_PATH, 'rb') as f:
        feature_names = pickle.load(f)
    return scaler, encoders, feature_names


def run_preprocessing(csv_path: str, test_size: float = 0.2,
                      random_state: int = 42):
    """
    Full training preprocessing pipeline.

    Returns:
        X_train, X_test, y_train, y_test, scaler, encoders, feature_names
    """
    df = load_data(csv_path)
    df = clean_data(df)
    df, encoders = encode_features(df, fit=True)
    X, y = split_features_target(df)

    feature_names = list(X.columns)
    logger.info(f"Feature names: {feature_names}")

    # Train / test split BEFORE SMOTE (to avoid data leakage)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=test_size, random_state=random_state, stratify=y
    )

    # Scale features
    X_train_scaled, scaler = scale_features(X_train, fit=True)
    X_test_scaled, _ = scale_features(X_test, fit=False, scaler=scaler)

    # Apply SMOTE only on training data
    X_train_balanced, y_train_balanced = apply_smote(X_train_scaled, y_train,
                                                     random_state=random_state)

    # Persist preprocessors
    save_preprocessors(scaler, encoders, feature_names)

    return (X_train_balanced, X_test_scaled,
            y_train_balanced, y_test,
            scaler, encoders, feature_names)


def preprocess_single_input(raw_input: dict):
    """
    Preprocess a single customer record for inference.

    Args:
        raw_input: dict with keys matching feature column names.

    Returns:
        Scaled numpy array ready for model.predict()
    """
    scaler, encoders, feature_names = load_preprocessors()

    df = pd.DataFrame([raw_input])

    # Encode categoricals
    df, _ = encode_features(df, fit=False, encoders=encoders)

    # Ensure column order matches training
    for col in feature_names:
        if col not in df.columns:
            df[col] = 0
    df = df[feature_names]

    X_scaled, _ = scale_features(df, fit=False, scaler=scaler)
    return X_scaled
