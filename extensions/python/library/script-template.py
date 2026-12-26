"""A small command line script to start from: arguments, clear errors, exit codes."""
from __future__ import annotations

import argparse
import sys
from pathlib import Path


def count_words(path: Path) -> int:
    return len(path.read_text(encoding="utf-8").split())


def main() -> int:
    parser = argparse.ArgumentParser(description="Counts the words in text files.")
    parser.add_argument("files", nargs="+", type=Path)
    args = parser.parse_args()
    failed = False
    for path in args.files:
        try:
            print(f"{count_words(path):8} {path}")
        except (OSError, UnicodeDecodeError) as error:
            print(f"{path}: {error}", file=sys.stderr)
            failed = True
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
