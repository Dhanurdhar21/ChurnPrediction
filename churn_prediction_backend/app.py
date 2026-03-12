"""
app.py  (top-level convenience entry point)
============================================
Run from the churn_prediction_backend/ directory:

    python app.py

This script changes directory to the project root before starting Flask
so all relative imports resolve correctly.
"""
import os
import sys

# Set working directory to backend root (where this script lives)
backend_root = os.path.dirname(os.path.abspath(__file__))
os.chdir(backend_root)
sys.path.insert(0, backend_root)

from api.app import app

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'false').lower() == 'true'
    print(f"\n  Churn Prediction API → http://127.0.0.1:{port}\n")
    app.run(host='0.0.0.0', port=port, debug=debug)
