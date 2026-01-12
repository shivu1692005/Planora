import subprocess
import webbrowser
import time
import urllib.request
import sys
import os
import psutil


# Base directory (where this script is located)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Directory structure (Must match your actual Folder structure):
# └─ Main React Project Folder (e.g., Planora)
#    ├─ Client
#    │  ├─ Frontend
#    │  └─ Backend
#    └─ Admin
#       ├─ Frontend
#       └─ Backend
# and your script is inside Planora folder
# then BASE_DIR will point to D:/Planora automatically.

# ====== CONFIG ======
CLIENT_FRONTEND = os.path.join(BASE_DIR, "Client", "Frontend")
CLIENT_BACKEND  = os.path.join(BASE_DIR, "Client", "Backend")
ADMIN_FRONTEND  = os.path.join(BASE_DIR, "Admin", "Frontend")
ADMIN_BACKEND   = os.path.join(BASE_DIR, "Admin", "Backend")
ChatBot_API   = os.path.join(BASE_DIR)
# ====================

WT_PROCESS = None   # will store the launched wt.exe process


def launch_in_windows_terminal():
    """
    Relaunch this script inside Windows Terminal with 5 tabs:
    1 -> Python menu
    2 -> Client Frontend
    3 -> Client Backend
    4 -> Admin Frontend
    5 -> Admin Backend
    """
    global WT_PROCESS

    python_exe = sys.executable
    script_file = os.path.abspath(__file__)

    cmd = (
        f'wt -d "{os.path.dirname(script_file)}" -p "Command Prompt" --title "Controller" cmd /k "{python_exe} {script_file} --menu" '
        f'; new-tab -d "{CLIENT_FRONTEND}" -p "Command Prompt" --title "Client Frontend" cmd /k "npm run dev" '
        f'; new-tab -d "{CLIENT_BACKEND}" -p "Command Prompt" --title "Client Backend" cmd /k "npm start" '
        f'; new-tab -d "{ADMIN_FRONTEND}" -p "Command Prompt" --title "Admin Frontend" cmd /k "npm run dev" '
        f'; new-tab -d "{ADMIN_BACKEND}" -p "Command Prompt" --title "Admin Backend" cmd /k "npm start" '
        f'; new-tab -d "{ChatBot_API}" -p "Command Prompt" --title "Chat Bot API" cmd /k "py chatBot_Api_Gemini.py" '
    )

    WT_PROCESS = subprocess.Popen(
        cmd,
        shell=True,
        creationflags=subprocess.CREATE_NEW_PROCESS_GROUP
    )


def shutdown_all():
    """Force kill the current Windows Terminal tab and optionally all of WT."""
    print("🛑 Stopping all services ...")

    try:
        # Get parent process (the console tab host: cmd.exe / powershell.exe)
        parent = psutil.Process(os.getppid())

        # Kill the parent process (the tab)
        parent.kill()

        # OPTIONAL: kill the entire Windows Terminal (uncomment if you want all tabs gone)
        # subprocess.run("taskkill /F /T /IM wt.exe", shell=True)

    except Exception as e:
        print(f"⚠️ Failed to close terminal: {e}")
    finally:
        os._exit(0)


def open_url(url):
    try:
        with urllib.request.urlopen(url, timeout=1):
            pass
        print(f"🌐 Opening {url} in browser...")
        webbrowser.open(url)
        return
    except Exception:
        print(f"⚠️ Could not detect dev server, opening {url}")

def open_vscode_menu():
    while True:
        print("\n===== OPEN IN VS CODE =====")
        print("1. Client Frontend (React)")
        print("2. Client Backend")
        print("3. Admin Frontend (React)")
        print("4. Admin Backend")
        print("5. ChatBot API")
        print("0. Exit (stop all services and close WT)")
        choice = input("👉 Select option: ").strip()

        if choice == "1":
            subprocess.Popen(["code", CLIENT_FRONTEND], shell=True)
        elif choice == "2":
            subprocess.Popen(["code", CLIENT_BACKEND], shell=True)
        elif choice == "3":
            subprocess.Popen(["code", ADMIN_FRONTEND], shell=True)
        elif choice == "4":
            subprocess.Popen(["code", ADMIN_BACKEND], shell=True)
        elif choice == "5":
            subprocess.Popen(["code", os.path.join(ChatBot_API,"chatBot_Api_Gemini.py")], shell=True)
        elif choice == "0":
            shutdown_all()
            break
        else:
            print("❌ Invalid choice! Try again.")


if __name__ == "__main__":
    if "--menu" in sys.argv:
        print(f"⏳ Waiting 8s for dev servers to boot...")
        time.sleep(8)
        open_url("http://localhost:5173/")
        open_url("http://localhost:5175/")
        open_vscode_menu()
    else:
        launch_in_windows_terminal()
