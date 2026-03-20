from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import numpy as np
from pydantic import BaseModel
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder, StandardScaler

# ===========================
# INIT APP
# ===========================
app = FastAPI()

# CORS (important for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===========================
# INPUT MODEL
# ===========================
class FraudInput(BaseModel):
    Age: int
    ClaimAmount: float

# ===========================
# LOAD & TRAIN MODEL
# ===========================
df = pd.read_csv("fraud_oracle.csv")
df = df.dropna()

# Encode categorical
label_encoders = {}
for col in df.select_dtypes(include=['object']).columns:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    label_encoders[col] = le

# Features & target
X = df.drop("FraudFound_P", axis=1)
y = df["FraudFound_P"]

# Scale
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train model
model = RandomForestClassifier()
model.fit(X_scaled, y)

# ===========================
# ROUTES
# ===========================

@app.get("/")
def home():
    return {"message": "Insurance Fraud API Running"}

@app.post("/predict")
def predict(data: FraudInput):
    # Create full feature input (important)
    input_data = np.zeros((1, X.shape[1]))

    # Map values to correct columns
    if "Age" in X.columns:
        input_data[0][list(X.columns).index("Age")] = data.Age

    if "ClaimAmount" in X.columns:
        input_data[0][list(X.columns).index("ClaimAmount")] = data.ClaimAmount

    # Scale input
    input_scaled = scaler.transform(input_data)

    # Predict
    prediction = model.predict(input_scaled)[0]
    probability = model.predict_proba(input_scaled)[0][1]

    return {
        "prediction": "Fraud" if prediction == 1 else "Not Fraud",
        "confidence": round(float(probability), 2)
    }