#!/usr/bin/env python3
"""Strona Hossy — lokalny serwer: pliki strony + proxy do SEC EDGAR i notowań (Yahoo Finance) dla FinModel Academy.

Uruchomienie:  python3 server.py   →  http://localhost:8765 (Akademia: /akademia/)
SEC wymaga nagłówka User-Agent z kontaktem: SEC_USER_AGENT="Imię Nazwisko adres@email" python3 server.py
"""
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("PORT", 8765))
STATIC = os.path.dirname(os.path.abspath(__file__))
UA = os.environ.get("SEC_USER_AGENT", "")
_cache = {}


def fetch(url, ttl=3600, ua=None):
    hit = _cache.get(url)
    if hit and time.time() - hit[0] < ttl:
        return hit[1]
    req = urllib.request.Request(url, headers={"User-Agent": ua or UA, "Accept-Encoding": "identity"})
    with urllib.request.urlopen(req, timeout=20) as r:
        body = r.read()
    _cache[url] = (time.time(), body)
    return body


def ticker_to_cik(ticker):
    data = json.loads(fetch("https://www.sec.gov/files/company_tickers.json", ttl=86400))
    t = ticker.upper()
    for row in data.values():
        if row["ticker"] == t:
            return row["cik_str"], row["title"]
    return None, None


def _days(a, b):
    return (date.fromisoformat(b) - date.fromisoformat(a)).days


def annual_series(facts, concepts, years=5):
    """Roczne wartości (10-K, okres ~12 mies.) z pierwszego dostępnego konceptu us-gaap."""
    gaap = facts.get("facts", {}).get("us-gaap", {})
    for c in concepts:
        units = gaap.get(c, {}).get("units", {}).get("USD")
        if not units:
            continue
        by_end = {}
        for f in units:
            if f.get("form") != "10-K" or "start" not in f:
                continue
            if not 350 <= _days(f["start"], f["end"]) <= 380:
                continue
            prev = by_end.get(f["end"])
            if prev is None or f["filed"] > prev["filed"]:
                by_end[f["end"]] = f
        if by_end:
            ends = sorted(by_end)[-years:]
            return c, {e[:4]: by_end[e]["val"] / 1e6 for e in ends}
    return None, {}


def latest_instant(facts, concepts, ns="us-gaap", unit="USD"):
    space = facts.get("facts", {}).get(ns, {})
    for c in concepts:
        units = space.get(c, {}).get("units", {}).get(unit)
        if units:
            f = max(units, key=lambda x: (x["end"], x["filed"]))
            return c, f["val"] / 1e6, f["end"]
    return None, None, None


def sec_company(ticker):
    if "@" not in UA:
        return {"error": 'SEC wymaga kontaktu w nagłówku. Uruchom serwer z SEC_USER_AGENT="Imię Nazwisko adres@email".'}
    cik, title = ticker_to_cik(ticker)
    if not cik:
        return {"error": f"Nie znaleziono tickera {ticker} w SEC EDGAR."}
    facts = json.loads(fetch(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json"))
    series = {
        "revenue": ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet"],
        "ebit": ["OperatingIncomeLoss"],
        "da": ["DepreciationDepletionAndAmortization", "DepreciationAndAmortization", "DepreciationAmortizationAndAccretionNet", "DepreciationAmortizationAndOther", "DepreciationAndAmortizationExcludingAmortizationOfIntangibleAssets"],
        "capex": ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"],
    }
    out, used = {}, {}
    for key, concepts in series.items():
        used[key], out[key] = annual_series(facts, concepts)
    years = sorted(set().union(*[set(v) for v in out.values()]))[-5:]
    hist = {k: [round(out[k].get(y), 1) if out[k].get(y) is not None else None for y in years] for k in out}
    cash = latest_instant(facts, ["CashAndCashEquivalentsAtCarryingValue"])
    debt_parts = []
    for c in (["LongTermDebt"], ["LongTermDebtNoncurrent"], ["LongTermDebtCurrent"], ["ShortTermBorrowings"], ["CommercialPaper"]):
        debt_parts.append(latest_instant(facts, c))
    debt = debt_parts[0][1] if debt_parts[0][1] is not None else sum(p[1] or 0 for p in debt_parts[1:3])
    debt += sum(p[1] or 0 for p in debt_parts[3:])
    shares = latest_instant(facts, ["EntityCommonStockSharesOutstanding"], ns="dei", unit="shares")
    return {
        "name": title, "cik": cik, "currency": "USD", "unit": "mln",
        "years": years, "hist": hist, "concepts": used,
        "cash": round(cash[1] or 0, 1), "debt": round(debt, 1),
        "netDebt": round(debt - (cash[1] or 0), 1),
        "shares": round(shares[1], 2) if shares[1] else None,
        "asOf": cash[2],
        "source": f"https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK={cik}&type=10-K",
    }


def quote(symbol):
    """Ostatni kurs z publicznego endpointu wykresów Yahoo Finance (GPW: TICKER.WA, USA: TICKER)."""
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(symbol.upper())}?range=5d&interval=1d"
    try:
        meta = json.loads(fetch(url, ttl=900, ua="Mozilla/5.0"))["chart"]["result"][0]["meta"]
    except (urllib.error.HTTPError, KeyError, IndexError, TypeError):
        return {"error": f"Brak notowań dla {symbol}."}
    return {"symbol": meta["symbol"], "close": meta["regularMarketPrice"], "currency": meta.get("currency"),
            "date": date.fromtimestamp(meta["regularMarketTime"]).isoformat(), "source": f"https://finance.yahoo.com/quote/{meta['symbol']}"}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=STATIC, **kw)

    def _json(self, payload, status=200):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        try:
            if u.path == "/api/sec":
                return self._json(sec_company(q["ticker"][0].strip()))
            if u.path == "/api/quote":
                return self._json(quote(q["s"][0].strip()))
        except (urllib.error.URLError, KeyError, ValueError) as e:
            return self._json({"error": f"Błąd pobierania danych: {e}"}, 502)
        if u.path.startswith(("/.git", "/.claude", "/server.py")):
            return self._json({"error": "Brak dostępu"}, 404)
        return super().do_GET()


if __name__ == "__main__":
    print(f"Strona Hossy → http://localhost:{PORT}  (FinModel Academy: /akademia/)")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
