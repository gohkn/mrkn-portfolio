#!/usr/bin/env python3
"""Verify BMAD ticket traceability, frontmatter drift, and file completeness."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys


def run_tickets(subcommand: str) -> dict:
    base_cmd = ["python3", "_bmad/method/scripts/tickets.py", subcommand]
    try:
        import yaml  # noqa: F401
        cmd = base_cmd
    except ImportError:
        uv = shutil.which("uv")
        if not uv:
            raise RuntimeError("Neither pyyaml nor uv is available to run tickets.py")
        cmd = [uv, "run", "--no-cache", "_bmad/method/scripts/tickets.py", subcommand]

    out = subprocess.check_output(cmd, text=True)
    return json.loads(out)


def main() -> int:
    trace = run_tickets("trace")
    status = run_tickets("status")

    errors: list[str] = []

    if trace.get("clean") is not True:
        errors.append(f"tickets.py trace clean != true: {json.dumps(trace)}")
    if trace.get("refined") is not True:
        errors.append("tickets.py trace refined != true")

    for key in ("unpinned_after", "undeclared_after", "order_conflict"):
        val = status.get(key) or []
        if val:
            errors.append(f"{key} is non-empty: {val}")

    drift = [
        {"id": t.get("id"), "drift": t.get("drift")}
        for t in status.get("tickets", [])
        if t.get("drift")
    ]
    if drift:
        errors.append(f"frontmatter drift detected: {drift}")

    missing_files = [
        t.get("id")
        for t in status.get("tickets", [])
        if t.get("state") in ("review", "done") and not t.get("file")
    ]
    if missing_files:
        errors.append(f"built/done tickets missing story markdown file: {missing_files}")

    if errors:
        for err in errors:
            print(f"[bmad-check] ERROR: {err}", file=sys.stderr)
        return 1

    print(
        f"[bmad-check] OK — epic={status.get('folder')}, "
        f"counts={status.get('counts')}, "
        f"reqs={len(trace.get('declared_ids', []))}, drift=0"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
