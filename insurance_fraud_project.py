import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.decomposition import PCA
from sklearn.neural_network import MLPRegressor
from sklearn.metrics import classification_report

print("🚀 Insurance Fraud Detection System Starting...")

# LOAD DATA
df = pd.read_csv("fraud_oracle.csv")

# CLEAN DATA
df = df.dropna()

# ENCODE CATEGORICAL DATA
for col in df.select_dtypes(include=['object']).columns:
    df[col] = LabelEncoder().fit_transform(df[col])

# SPLIT FEATURES & TARGET
X = df.drop("FraudFound_P", axis=1)
y = df["FraudFound_P"]

# SCALE DATA
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# TRAIN TEST SPLIT
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

# ===============================
# 🎯 RANDOM FOREST
# ===============================
print("\n🎯 Training Random Forest...")

rf = RandomForestClassifier()
rf.fit(X_train, y_train)

y_pred = rf.predict(X_test)

print("\n📊 Random Forest Results:")
print(classification_report(y_test, y_pred))

# ===============================
# 📉 PCA
# ===============================
print("\n📉 Applying PCA...")

pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_scaled)

plt.scatter(X_pca[:, 0], X_pca[:, 1], c=y, cmap='coolwarm')
plt.title("PCA Visualization")
plt.show()

# ===============================
# 🤖 AUTOENCODER (MLP)
# ===============================
print("\n🤖 Training Autoencoder (MLP)...")

autoencoder = MLPRegressor(hidden_layer_sizes=(10, 5, 10),
                           max_iter=50,
                           random_state=42)

autoencoder.fit(X_train, X_train)

recon = autoencoder.predict(X_test)

mse = np.mean((X_test - recon)**2, axis=1)

threshold = np.percentile(mse, 95)
anomalies = mse > threshold

print("\n🔍 Fraud Detection (Autoencoder):")
print("Total anomalies detected:", np.sum(anomalies))

plt.hist(mse, bins=50)
plt.title("Reconstruction Error")
plt.show()

print("\n🎉 PROJECT COMPLETED SUCCESSFULLY!")