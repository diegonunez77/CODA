#!/usr/bin/env python3
"""
Run the website development server from the project root.

Use with the project's virtual environment activated:
    source .venv/bin/activate   # Linux/macOS
    python run_dev.py

This script installs npm dependencies if needed, then starts the Vite dev server
so the site is available at http://localhost:5173/
"""

import os
import subprocess
import sys

# Project root is the directory containing this script
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
WEBSITE_DIR = os.path.join(PROJECT_ROOT, "website")


def main() -> None:
    os.chdir(WEBSITE_DIR)

    # Ensure dependencies are installed
    if not os.path.isdir(os.path.join(WEBSITE_DIR, "node_modules")):
        print("Installing npm dependencies...")
        subprocess.run(["npm", "install"], check=True)

    # Start Vite dev server (inherits terminal; Ctrl+C to stop)
    subprocess.run(["npm", "run", "dev"], check=True)


if __name__ == "__main__":
    sys.exit(main() or 0)
