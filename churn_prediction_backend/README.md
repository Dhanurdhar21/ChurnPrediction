# Churn Prediction Backend

A production-ready Python backend for predicting customer churn using Machine Learning.

## Quick Start

### 1. Install Dependencies
```bash
cd churn_prediction_backend
pip install -r requirements.txt
```

### 2. Train the Model
```bash
# From the churn_prediction_backend/ directory:
python training/train_model.py
```
This will:
- Load `data/churn_dataset.csv`
- Preprocess data (encoding, scaling, SMOTE)
- Train Logistic Regression, Random Forest, and XGBoost
- Auto-select the best model by F1 score
- Save `models/churn_model.pkl`, `models/scaler.pkl`, `models/label_encoders.pkl`
- Write `models/evaluation_report.json`

### 3. Start the API
```bash
# From the churn_prediction_backend/ directory:
python api/app.py
```
API runs on **http://localhost:5000**

---

## API Endpoints

### Health Check
```
GET /health
```
```json
{ "status": "Backend running" }
```

---

### Train Model
```
POST /train
```
Triggers retraining and returns metrics for the best model.

---

### Predict Churn — Format 1 (raw array)
```
POST /predict
Content-Type: application/json

{
  "features": [619, 0, 42, 2, 0.0, 1, 1, 1, 101348.88, 0]
}
```
Feature order matches training columns (see `GET /features`).

### Predict Churn — Format 2 (named fields, recommended)
```
POST /predict
Content-Type: application/json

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
```

**Response:**
```json
{
  "churn_prediction": 1,
  "churn_probability": 0.78,
  "risk_level": "High"
}
```

Risk levels: `Low` (< 40%) · `Medium` (40–70%) · `High` (≥ 70%)

---

### Model Info
```
GET /model/info
```
Returns the full evaluation report (metrics for all models, feature importances).

### Feature Names
```
GET /features
```
Returns the ordered list of feature names expected by the model.

---

## Dataset

The dataset (`data/churn_dataset.csv`) is a bank customer dataset with:

| Column | Type | Description |
|---|---|---|
| CreditScore | int | Customer credit score |
| Geography | str | Country (France / Spain / Germany) |
| Gender | str | Male / Female |
| Age | int | Customer age |
| Tenure | int | Years as customer |
| Balance | float | Account balance |
| NumOfProducts | int | Number of bank products |
| HasCrCard | int | Has credit card (0/1) |
| IsActiveMember | int | Active member (0/1) |
| EstimatedSalary | float | Estimated annual salary |
| Exited | int | **Target**: 1 = churned, 0 = stayed |

---

## Project Structure

```
churn_prediction_backend/
├── data/
│   └── churn_dataset.csv       # Training data
├── models/
│   ├── churn_model.pkl         # Best trained model
│   ├── scaler.pkl              # Fitted StandardScaler
│   ├── label_encoders.pkl      # Fitted LabelEncoders
│   ├── feature_names.pkl       # Feature column order
│   └── evaluation_report.json  # Training metrics report
├── preprocessing/
│   └── preprocess.py           # Data cleaning, encoding, scaling, SMOTE
├── training/
│   └── train_model.py          # Model training + evaluation + selection
├── api/
│   └── app.py                  # Flask REST API
├── utils/
│   └── helpers.py              # Risk classification, model loading
├── requirements.txt
└── README.md
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Port the Flask API listens on |
| `DEBUG` | `false` | Enable Flask debug mode |
