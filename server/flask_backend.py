"""
Flask backend for the Ezoterra · Майя mini‑app

This module implements a minimal API to support a TgTaps‑based mini‑app that
delivers daily forecasts, generates personalised PDF passports and offers
practice suggestions.  It avoids external dependencies such as reportlab by
reusing the matplotlib library (available in this environment) to produce
simple PDF files.  In a real deployment you would likely extract the
logic into separate modules and use a persistent datastore; here we keep
everything in memory and return placeholder values for demonstration.
"""

from __future__ import annotations

import io
import json
import os
import uuid
import time
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, Tuple

from flask import Flask, request, jsonify, send_file
import matplotlib.pyplot as plt


app = Flask(__name__)


def calculate_kin(gregorian_date: datetime) -> Tuple[int, int, int, int, bool]:
    """Compute the Dreamspell kin, seal, tone and wavespell for a date.

    This implementation uses a simple modular approach based off an epoch
    date.  The Dreamspell calendar cycles every 260 days.  For brevity we
    ignore leap seconds and other corrections.  The returned tuple
    corresponds to (kin, seal, tone, wavespell, is_gap_day).

    Args:
        gregorian_date: The date for which to calculate the kin.

    Returns:
        (kin, seal, tone, wavespell, is_gap_day)
    """
    # The Dreamspell epoch (26 July 1952) is commonly used in Arguelles' system.
    epoch = datetime(1952, 7, 26, tzinfo=timezone.utc)
    # Convert date to UTC midnight for consistency.
    date_utc = gregorian_date.astimezone(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    days_since_epoch = (date_utc - epoch).days
    # The kin number cycles every 260 days.
    kin = (days_since_epoch % 260) + 1
    # Seal (1..20) and tone (1..13) are derived from the kin.
    seal = ((kin - 1) % 20) + 1
    tone = ((kin - 1) % 13) + 1
    # Wavespell can be considered as the group of 13 days starting at kin
    # positions 1,14,27,...  For a simple implementation we compute it by
    # dividing (kin-1) by 13 and taking modulo 20.
    wavespell = ((kin - 1) // 13) + 1
    # Define a set of galactic activation portal (GAP) days.  In the Dreamspell
    # tradition there are 52 GAP days in the 260‑day Tzolkin.  We include a
    # small subset here for demonstration; in a real system you would define
    # the complete list.
    gap_days = {
        34, 45, 52, 65, 76, 83, 96, 107, 114, 127, 138, 145, 158, 169, 176,
        189, 200, 207, 220, 231, 238, 251, 262
    }
    is_gap = kin in gap_days
    return kin, seal, tone, wavespell, is_gap


def generate_daily_forecast(kin: int, seal: int, tone: int, wavespell: int, is_gap: bool) -> Dict[str, str]:
    """Return a placeholder forecast for the given kin parameters.

    In a production system this function would look up pre‑written
    interpretations from a database or compute them algorithmically.

    Args:
        kin: The kin number (1..260).
        seal: The seal number (1..20).
        tone: The tone number (1..13).
        wavespell: The wavespell number (1..20).
        is_gap: True if the day is a portal day.

    Returns:
        A dictionary with fields like 'intro', 'love', 'work', 'mood', 'tips'.
    """
    # For demonstration we construct simple messages.
    intro = f"Сегодня — Кин {kin}. Печать {seal}, Тон {tone}. Волновой модуль {wavespell}."
    portal = " Это портал Галактического активационного портала." if is_gap else ""
    love = f"В отношениях сегодня вам будет полезна открытость и внимание к партнёру."
    work = f"В работе постарайтесь сосредоточиться на долгосрочных целях и завершить начатое."
    mood = f"Позитивное и спокойное настроение поддержит ваш энергетический поток."
    tips = f"Не забывайте о благодарности и заботе о себе.{portal}"
    return {
        "intro": intro,
        "love": love,
        "work": work,
        "mood": mood,
        "tips": tips,
    }


def generate_pdf_for_user(user_profile: Dict[str, Any]) -> Tuple[bytes, str]:
    """Generate a simple PDF passport for the user.

    The PDF includes the user's name, date of birth and calculated kin
    information.  It uses matplotlib to draw text on a single page.

    Args:
        user_profile: A dictionary containing at least the fields 'tg_name',
                      'birth_date', 'kin', 'seal', 'tone', 'wavespell', 'is_gap'.

    Returns:
        A tuple (pdf_bytes, filename) where pdf_bytes is the binary PDF data
        and filename is a suggested file name.
    """
    # Create a figure sized roughly A4 (8.27 x 11.69 inches).
    fig = plt.figure(figsize=(8.27, 11.69))
    fig.text(0.5, 0.95, "Паспорт майянской души", fontsize=20, ha='center')
    y = 0.85
    lines = [
        f"Имя: {user_profile.get('tg_name', '—')}",
        f"Дата рождения: {user_profile.get('birth_date', '—')}",
        f"Кин рождения: {user_profile.get('kin', '—')}",
        f"Печать: {user_profile.get('seal', '—')}",
        f"Тон: {user_profile.get('tone', '—')}",
        f"Волновой модуль: {user_profile.get('wavespell', '—')}",
        f"Порталный день: {'Да' if user_profile.get('is_gap') else 'Нет'}",
        "",
        "Описание (демо): Это ваш личный майянский паспорт. Пожалуйста",
        "обратитесь к полноценной версии для развёрнутых описаний."
    ]
    for line in lines:
        fig.text(0.1, y, line, fontsize=12, ha='left')
        y -= 0.04
    # Hide axes and create a tight layout.
    plt.axis('off')
    fig.tight_layout()
    # Save to in‑memory buffer.
    buffer = io.BytesIO()
    fig.savefig(buffer, format='pdf')
    plt.close(fig)
    buffer.seek(0)
    # Use tg_name and birth_date to build filename.
    name = user_profile.get('tg_name', 'user').replace(' ', '_')
    date_str = user_profile.get('birth_date', '').replace('-', '')
    filename = f"Ezoterra_Maya_passport_{name}_{date_str}.pdf"
    return buffer.read(), filename


@app.after_request
def add_cors_headers(resp):
    resp.headers['Access-Control-Allow-Origin'] = '*'
    resp.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    resp.headers['Access-Control-Allow-Methods'] = 'POST, GET, OPTIONS'
    return resp


@app.route('/<path:_dummy>', methods=['OPTIONS'])
def cors_preflight(_dummy):
    return ('', 204)


@app.route('/auth/telegram/init', methods=['POST'])
def auth_telegram_init() -> Any:
    """Stub endpoint to simulate user authentication.

    The request should contain Telegram initData, but we simply return
    a placeholder token for demonstration.
    """
    data = request.json or {}
    # In a real implementation you would validate initData here.
    token = f"test-token-for-{data.get('user', 'unknown')}"
    return jsonify({"access_token": token})


@app.route('/profile/birth', methods=['POST'])
def profile_birth() -> Any:
    """Calculate the kin for a user's birth data and return the profile.

    Expected JSON body:
        {
          "tg_name": "User Name",
          "birth_date": "YYYY-MM-DD",
          "birth_time": "HH:MM" (optional),
          "birth_tz": "Europe/Moscow" (optional)
        }
    """
    data = request.json or {}
    tg_name = data.get('tg_name', '')
    birth_date_str = data.get('birth_date')
    if not birth_date_str:
        return jsonify({"error": "birth_date is required"}), 400
    try:
        dt = datetime.fromisoformat(birth_date_str)
    except Exception:
        return jsonify({"error": "Invalid birth_date format, expected YYYY-MM-DD"}), 400
    kin, seal, tone, wavespell, is_gap = calculate_kin(dt)
    profile = {
        "tg_name": tg_name,
        "birth_date": birth_date_str,
        "kin": kin,
        "seal": seal,
        "tone": tone,
        "wavespell": wavespell,
        "is_gap": is_gap,
    }
    return jsonify(profile)


@app.route('/daily', methods=['GET'])
def daily_forecast() -> Any:
    """Return a full daily forecast for the current date or specified date.

    Query parameters:
        tz (optional): IANA timezone string (ignored in this simple stub).  Defaults to UTC.
        date (optional): YYYY-MM-DD. Defaults to today.
    """
    tz = request.args.get('tz', 'UTC')
    date_str = request.args.get('date')
    if date_str:
        try:
            dt = datetime.fromisoformat(date_str)
        except Exception:
            return jsonify({"error": "Invalid date format, expected YYYY-MM-DD"}), 400
    else:
        dt = datetime.utcnow()
    kin, seal, tone, wavespell, is_gap = calculate_kin(dt)
    forecast = generate_daily_forecast(kin, seal, tone, wavespell, is_gap)
    # Add meta information to response.
    response = {
        "kin": kin,
        "seal": seal,
        "tone": tone,
        "wavespell": wavespell,
        "is_gap": is_gap,
        "forecast": forecast,
    }
    return jsonify(response)


@app.route('/ui/forecast-field', methods=['POST'])
def ui_forecast_field() -> Any:
    """Return a single string for the forecast field.

    TgTaps calls this endpoint with a JSON body containing user and date
    information.  We ignore the specifics here and return a placeholder.
    """
    # Extract date; if missing use today.
    body = request.json or {}
    date_str = body.get('date')
    try:
        dt = datetime.fromisoformat(date_str) if date_str else datetime.utcnow()
    except Exception:
        dt = datetime.utcnow()
    kin, seal, tone, wavespell, is_gap = calculate_kin(dt)
    forecast = generate_daily_forecast(kin, seal, tone, wavespell, is_gap)
    # Return a short summary (intro + tips) trimmed to 500 chars.
    summary = f"{forecast['intro']} {forecast['tips']}"
    return summary[:500]


@app.route('/ui/practice-field', methods=['POST'])
def ui_practice_field() -> Any:
    """Return a list of practice titles as a raw string.

    For demonstration we return a simple fixed list.  In practice this
    would pick exercises based on the kin and user profile.
    """
    practices = [
        "Медитация благодарности",
        "Дыхательная гимнастика",
        "Утренняя запись мыслей",
    ]
    return "\n".join(practices)


@app.route('/ui/pdf-status', methods=['POST'])
def ui_pdf_status() -> Any:
    """Return a plain text representing the PDF status for a user.

    In this stub we always return 'готово'.
    """
    return "готово"


@app.route('/pdf/generate', methods=['GET', 'POST'])
def pdf_generate() -> Any:
    """Generate a PDF for the user.

    Expected JSON body:
        {
          "tg_name": "User Name",
          "birth_date": "YYYY-MM-DD",
          ...
        }
    The endpoint returns a file response with the PDF.
    """
    data = request.json or {}
    if request.method == 'GET' and not data:
        data = {
            'tg_name': request.args.get('tg_name', 'User'),
            'birth_date': request.args.get('birth_date', '')
        }
    
    # Fill missing fields with defaults.
    user_profile = {
        'tg_name': data.get('tg_name', 'User'),
        'birth_date': data.get('birth_date', ''),
    }
    if user_profile['birth_date']:
        try:
            dt = datetime.fromisoformat(user_profile['birth_date'])
            kin, seal, tone, wavespell, is_gap = calculate_kin(dt)
            user_profile.update({
                'kin': kin,
                'seal': seal,
                'tone': tone,
                'wavespell': wavespell,
                'is_gap': is_gap,
            })
        except Exception:
            # If the date fails to parse, ignore kin details.
            pass
    pdf_bytes, filename = generate_pdf_for_user(user_profile)
    return send_file(
        io.BytesIO(pdf_bytes),
        mimetype='application/pdf',
        as_attachment=True,
        download_name=filename
    )


# PDF and Subscription Management API

from pathlib import Path

PDF_DIR = Path("static/pdfs").resolve()
INDEX_PATH = Path("pdf_index.json").resolve()
SUB_PATH = Path("sub_status.json").resolve()

# Load PDF index on startup
try:
    with open(INDEX_PATH, "r", encoding="utf-8") as f:
        PDF_INDEX = json.load(f)
except FileNotFoundError:
    PDF_INDEX = {"users": {}, "birthdates": {}, "daily": {}}

# Unsubscribe logging and rate limiting
UNSUBS_LOG_PATH = Path("data/unsubs.log").resolve()
# In-memory rate limiting: {user_id: last_request_timestamp}
RATE_LIMIT_STORE = {}
RATE_LIMIT_WINDOW = 30  # seconds

@app.route("/api/profile/set-birthdate", methods=["POST"])
def api_set_birthdate():
    """Save user's birth date."""
    data = request.json or {}
    user_id = data.get("user_id")
    birthdate = data.get("birthdate")
    
    if not user_id or not birthdate:
        return jsonify({"error": "user_id and birthdate are required"}), 400
    
    # In a real app, save to database
    # For demo, just return success
    return jsonify({"status": "ok"})

@app.route("/api/pdf/profile", methods=["GET"])
def api_pdf_profile():
    """Return URL to download profile PDF by birthdate."""
    birthdate = request.args.get("birthdate")
    
    if not birthdate:
        return jsonify({"error": "birthdate is required"}), 400
    
    filename = PDF_INDEX.get("birthdates", {}).get(birthdate)
    if not filename:
        return jsonify({"error": "not_found"}), 404
    
    return jsonify({"url": f"/static/pdfs/{filename}"})

@app.route("/api/pdf/daily", methods=["GET"])
def api_pdf_daily():
    """Return URL to download daily forecast PDF."""
    date = request.args.get("date")
    if not date:
        return jsonify({"error": "date is required"}), 400
    
    filename = PDF_INDEX.get("daily", {}).get(date)
    if not filename:
        return jsonify({"error": "Daily PDF not found"}), 404
    
    return jsonify({"url": f"/static/pdfs/{filename}"})

@app.route("/static/pdfs/<path:filename>", methods=["GET"])
def serve_pdf(filename):
    """Serve PDF files for download."""
    try:
        from flask import send_from_directory
        return send_from_directory(PDF_DIR, filename, mimetype="application/pdf", as_attachment=True)
    except FileNotFoundError:
        return jsonify({"error": "File not found"}), 404

@app.route("/api/subscription/status", methods=["GET"])
def api_sub_status():
    """Return subscription status for user."""
    user_id = request.args.get("user_id", "123456")  # Default for demo
    
    try:
        with open(SUB_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({
            "user_id": user_id,
            "user_rate": "Бесплатный",
            "sub_status": "expired", 
            "provider": "other",
            "support_url": "https://t.me/ezoterra_support"
        })

@app.route("/api/unsubscribe/request", methods=["POST"])
def api_unsubscribe_request():
    """Handle unsubscribe request from user."""
    try:
        data = request.json or {}
        
        # Validate required fields
        comment = data.get("comment", "").strip()
        if not comment:
            return jsonify({"error": "validation_failed", "fields": {"comment": "Comment is required"}}), 400
        
        if len(comment) < 5:
            return jsonify({"error": "validation_failed", "fields": {"comment": "Comment must be at least 5 characters"}}), 400
        
        if len(comment) > 1000:
            return jsonify({"error": "validation_failed", "fields": {"comment": "Comment must be less than 1000 characters"}}), 400
        
        # Rate limiting
        user_id = data.get("user_id", request.remote_addr)  # fallback to IP
        current_time = time.time()
        
        if user_id in RATE_LIMIT_STORE:
            time_diff = current_time - RATE_LIMIT_STORE[user_id]
            if time_diff < RATE_LIMIT_WINDOW:
                return jsonify({"error": "rate_limited"}), 429
        
        RATE_LIMIT_STORE[user_id] = current_time
        
        # Create request record
        request_id = str(uuid.uuid4())
        timestamp = datetime.utcnow().isoformat() + "Z"
        
        log_entry = {
            "request_id": request_id,
            "user_id": data.get("user_id"),
            "username": data.get("username"),
            "email": data.get("email"),
            "provider": data.get("provider"),
            "rate": data.get("rate"),
            "sub_status": data.get("sub_status"),
            "next_charge_date": data.get("next_charge_date"),
            "comment": comment,
            "user_agent": data.get("user_agent"),
            "ts": data.get("ts") or timestamp,
            "created_at": timestamp
        }
        
        # Ensure log directory exists
        os.makedirs(UNSUBS_LOG_PATH.parent, exist_ok=True)
        
        # Write to log file
        with open(UNSUBS_LOG_PATH, "a", encoding="utf-8") as f:
            f.write(json.dumps(log_entry, ensure_ascii=False) + "\n")
        
        return jsonify({"status": "ok", "request_id": request_id})
        
    except Exception as e:
        print(f"Error in unsubscribe request: {e}")  # In production, use proper logging
        return jsonify({"error": "internal"}), 500

if __name__ == '__main__':
    # Run the Flask development server if executed directly.  In production
    # this would be run behind a WSGI/ASGI server.
    app.run(host='0.0.0.0', port=8000)