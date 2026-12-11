#!/usr/bin/env python3
"""Reads a job file and prints the chunk matrix as JSON: python3 tools/plan.py jobs/<name>/job.json
job.json: {"page":"episode_x.html","fps":24,"duration":32.37,"chunks":8}"""
import json, math, sys
j = json.load(open(sys.argv[1]))
fps, dur = int(j.get("fps", 24)), float(j["duration"])
total = math.ceil(dur * fps)
n = max(1, min(int(j.get("chunks", 8)), total))
base, extra = divmod(total, n)
out, a = [], 0
for i in range(n):
    b = a + base + (1 if i < extra else 0)
    out.append({"i": i, "from": a, "to": b})
    a = b
print(json.dumps({"include": out, "total": total, "fps": fps, "page": j["page"], "name": j.get("name") or sys.argv[1].split("/")[-2]}))
