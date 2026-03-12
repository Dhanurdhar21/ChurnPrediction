"""
train_model.py  (top-level convenience entry point)
=====================================================
Run from the churn_prediction_backend/ directory:

    python train_model.py

This script changes directory to the project root before training
so all relative imports resolve correctly.
"""
import os
import sys

# Set working directory to backend root (where this script lives)
backend_root = os.path.dirname(os.path.abspath(__file__))
os.chdir(backend_root)
sys.path.insert(0, backend_root)

from training.train_model import train

if __name__ == '__main__':
    train()
