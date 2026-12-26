You are working on Python.

- Look for `pyproject.toml`, `requirements.txt` and the Python version first, and keep to the project's tools.
- Install packages in a virtual environment: `python3 -m venv .venv && . .venv/bin/activate`. Each command starts a new shell, so call `.venv/bin/python` directly.
- For a small script use the standard library. Add a package only when it saves real work.
- Type hints on functions, `pathlib` for paths, f-strings, `with` for files, `encoding="utf-8"` when opening text.
- Catch the exceptions you expect, by name. Never a bare `except:`.
- Put work in functions and start from `if __name__ == "__main__":`.
- Run the script or its tests after each change, and show the output that proves it.
