# Python in Termux on Android

- `pkg install python` brings Python and pip. Don't upgrade pip itself with pip: it comes from the package.
- Packages with compiled parts often fail to build with pip. Termux has many ready: `pkg install python-numpy`, `python-pillow`, `python-cryptography`, `python-lxml`. More come from `pkg install tur-repo`.
- To see those inside a virtual environment, make it with `python3 -m venv --system-site-packages .venv`.
- No desktop windows. Save charts to a file, or show a page on `http://127.0.0.1:8000`.
- Files on the phone's storage can't be made executable. Run them with `python3 file.py`, and keep virtual environments in the Termux home folder.
