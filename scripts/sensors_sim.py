
"""
sensors_sim.py — Gera dataset simulado para o Smart Office 4.0
Uso:
  python scripts/sensors_sim.py --minutes 180 --seed 42 --out public/data/latest.json
"""
import json, random, argparse, math
from datetime import datetime, timedelta

def simulate(minutes=180, seed=42):
    random.seed(seed)
    base = datetime.now().replace(second=0, microsecond=0)
    energy, temperature, occupancy = [], [], []
    kwh = 20.0
    temp = 23.0
    rooms = ["Reunião A", "Reunião B", "Open Space", "Diretoria"]

    for i in range(minutes):
        t = (base + timedelta(minutes=i)).strftime("%H:%M")
        # Energia (kWh) com sazonalidade e ruído
        kwh = max(5, kwh + random.uniform(-0.6,0.8) + 2*math.sin(i/24))
        energy.append({"t": t, "kwh": round(kwh, 2)})
        # Temperatura (°C) com leve drift
        temp = min(28, max(19, temp + random.uniform(-0.1,0.15)))
        temperature.append({"t": t, "celsius": round(temp, 2)})
        # Ocupação: distribuição aleatória que soma até ~60
        remaining = 60
        counts = []
        for r in range(len(rooms)-1):
            v = max(0, int(random.gauss(remaining/(len(rooms)-r), 5)))
            remaining -= v
            counts.append(v)
        counts.append(max(0, remaining))
        occupancy = [{"room": r, "people": c} for r,c in zip(rooms, counts)]

    return {"generated_at": base.isoformat(), "energy": energy, "temperature": temperature, "occupancy": occupancy}

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--minutes", type=int, default=180)
    p.add_argument("--seed", type=int, default=42)
    p.add_argument("--out", type=str, default="public/data/latest.json")
    args = p.parse_args()

    data = simulate(args.minutes, args.seed)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"[ok] Arquivo salvo em {args.out} com {len(data['energy'])} pontos.")

if __name__ == "__main__":
    main()
