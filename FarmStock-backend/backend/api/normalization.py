# backend/api/normalization.py

STATE_FIX = {
    "andhra pradesh": "Andhra Pradesh",
    "tamilnadu": "Tamil Nadu",
    "kerela": "Kerala",
    "odissa": "Odisha",
}

MARKET_FIX = {
    "bangalore": "Bengaluru",
    "madras": "Chennai",
    "bombay": "Mumbai",
    "kasargod": "Kasaragod",
    "trivandrum": "Thiruvananthapuram",
}

def normalize_state(state: str) -> str:
    if not state:
        return state
    return STATE_FIX.get(state.strip().lower(), state.strip().title())

def normalize_market(market: str) -> str:
    if not market:
        return market
    return MARKET_FIX.get(market.strip().lower(), market.strip().title())

def normalize_commodity(commodity: str) -> str:
    if not commodity:
        return commodity
    return commodity.strip().title()
