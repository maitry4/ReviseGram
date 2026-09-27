import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "app.db"

def connect(path=DB_PATH, **kwargs):
    kwargs.setdefault("check_same_thread", False)
    conn = sqlite3.connect(path, **kwargs)
    conn.row_factory = sqlite3.Row
    return conn
