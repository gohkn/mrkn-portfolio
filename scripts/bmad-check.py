#!/usr/bin/env python3
"""Verify BMAD ticket traceability, frontmatter drift, and file completeness across all epics."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path


def run_tickets(subcommand: str, target_dir: str | None = None) -> dict:
    base_cmd = ["python3", "_bmad/method/scripts/tickets.py", subcommand]
    if target_dir:
        base_cmd.append(target_dir)
    try:
        import yaml  # noqa: F401

        cmd = base_cmd
    except ImportError:
        uv = shutil.which("uv")
        if not uv:
            raise RuntimeError("Neither pyyaml nor uv is available to run tickets.py")
        cmd = [uv, "run", "--no-cache", "_bmad/method/scripts/tickets.py", subcommand]
        if target_dir:
            cmd.append(target_dir)

    out = subprocess.check_output(cmd, text=True)
    return json.loads(out)


def check_epic(epic_name: str | None = None) -> list[str]:
    trace = run_tickets("trace", epic_name)
    status = run_tickets("status", epic_name)

    errors: list[str] = []
    label = status.get("folder") or epic_name or "active"

    if trace.get("clean") is not True:
        errors.append(f"[{label}] tickets.py trace clean != true: {json.dumps(trace)}")
    if trace.get("refined") is not True:
        errors.append(f"[{label}] tickets.py trace refined != true")

    for key in ("unpinned_after", "undeclared_after", "order_conflict"):
        val = status.get(key) or []
        if val:
            errors.append(f"[{label}] {key} is non-empty: {val}")

    drift = [
        {"id": t.get("id"), "drift": t.get("drift")}
        for t in status.get("tickets", [])
        if t.get("drift")
    ]
    if drift:
        errors.append(f"[{label}] frontmatter drift detected: {drift}")

    missing_files = [
        t.get("id")
        for t in status.get("tickets", [])
        if t.get("state") in ("review", "done") and not t.get("file")
    ]
    if missing_files:
        errors.append(f"[{label}] built/done tickets missing story markdown file: {missing_files}")

    if not errors:
        print(
            f"[bmad-check] OK — epic={label}, "
            f"counts={status.get('counts')}, "
            f"reqs={len(trace.get('declared_ids', []))}, drift=0"
        )
    return errors


def main() -> int:
    output_dir = Path("_bmad-output")
    epic_dirs = sorted(
        p.name
        for p in output_dir.iterdir()
        if p.is_dir() and p.name.startswith("epic-") and (p / "tickets" / "tickets.toml").exists()
    )

    errors = check_epic(None)
    checked = {run_tickets("status").get("folder")}
    for epic in epic_dirs:
        if epic not in checked:
            errors.extend(check_epic(epic))

    if errors:
        for err in errors:
            print(f"[bmad-check] ERROR: {err}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
