# Dynamic Island

A Windows Dynamic Island-style desktop app with media controls, JARVIS, workspaces, phone tools, lyrics, and an optional browser helper.

**[Download Dynamic Island Preview 15 for Windows](https://raw.githubusercontent.com/Arya-Gupta0712/DYNAMIC-ISLAND/main/Dynamic-Island-Phone-Preview-15.zip)**

Download the app ZIP using the link above, not GitHub’s **Code → Download ZIP** (which downloads a copy of the repository).

## Before you install

- **Operating system:** 64-bit Windows 10 version 1809 or newer, or Windows 11
- **Required:** Only the Dynamic Island ZIP package
- **Not required:** Rainmeter, PowerShell, or an installer
- **Optional:** Android Platform-Tools for the Phone tab; scrcpy for phone mirroring

## Install Dynamic Island for the first time

1. Download **Dynamic-Island-Phone-Preview-15.zip** using the link above.
2. Right-click the ZIP file and choose **Extract All**.
3. Extract it to a normal writable folder, for example:
   `C:\Users\YourName\Apps\DynamicIsland`
4. Open the extracted folder and double-click **Dynamic Island Phone Preview.exe**.
5. The Island will appear near the top of your screen and in the Windows system tray.
6. Optional: right-click the EXE and choose **Create shortcut** so you can start it easily later.

Do not install it inside **Program Files**, a network drive, or a cloud-only folder. The updater needs permission to replace the EXE.

## If you already have an older Phone Preview

### Phone Preview 5 or earlier

1. Right-click the old Island tray icon. Look under the **^** hidden-icons arrow.
2. Choose **Quit Dynamic Island**.
3. Extract the new ZIP.
4. Copy the new **Dynamic Island Phone Preview.exe** over the older **Phone Preview EXE** in its writable folder.
5. Open the updated EXE.

Do not replace your original non-preview Island application. Your preview settings, workspaces, and saved contacts should remain available.

### Phone Preview 6 or newer

1. Download the app ZIP linked above and **leave it zipped**. If you already have Preview 15, you do not need to install it again.
2. Right-click the Island tray icon.
3. Choose **Install update ZIP…**
4. Select the ZIP file.
5. Check the version shown by the app and choose **Yes**.

The app verifies the update package, closes, replaces the main EXE, and restarts. You do not need to change your shortcut or extract the update ZIP. The updater changes the main EXE only; it does not update the optional Browser Helper.

## Security note

The EXE is not Windows code-signed. Only run a copy you downloaded from a source you trust. If Windows shows a security warning, verify the file before continuing and **do not disable Windows security**.

## Basic controls

Make sure the Island is focused when using these shortcuts:

| Shortcut | Opens |
|---|---|
| `Ctrl+1` | JARVIS |
| `Ctrl+2` | Media |
| `Ctrl+3` | AI setup |
| `Ctrl+4` | Shelf |
| `Ctrl+7` | Workspaces |
| `Ctrl+8` | Phone |

Press `Ctrl+.` or choose **Open JARVIS** from the tray to type commands or questions.

Examples:

- `Spotify` or `open Notepad`
- `play`, `pause`, or `next track`
- `show tab workspaces`
- `phone status`
- `explain binary search with an example`

## Optional Browser Helper

The Browser Helper lets Dynamic Island open or focus an exact tab that is already open.

1. Open your browser’s extensions page.
2. Turn on **Developer mode**.
3. Choose **Load unpacked**.
4. Select the repository’s **Browser Helper** folder—the folder containing `manifest.json`.
5. Open the extension and use its **Pair** button when Dynamic Island asks for pairing.

The extension is optional. Dynamic Island works without it.

## Optional Android Phone tab

### USB connection

1. Install Google Android Platform-Tools.
2. Enable **USB debugging** on your unlocked Android phone.
3. Connect the phone with a data cable and approve your PC on the phone.
4. In Dynamic Island, open **Phone → Setup**, choose **USB**, select `adb.exe`, and click **Check USB connection**.

### Wi-Fi connection

1. Put the PC and phone on the same trusted private Wi-Fi.
2. Enable **Wireless debugging** in Android Developer options.
3. If needed, use **Pair device with pairing code**.
4. Enter the phone’s pairing IP, pairing port, and six-digit code in Dynamic Island.
5. Close the pairing popup, enter the phone’s current IP address and port, then click **Connect**.

Turn Wireless debugging off or remove the PC from **Paired devices** when finished.

## Troubleshooting

- **The Island does not appear:** Start the EXE again and check the system tray.
- **An update fails:** Make sure the app is in a writable local folder, not Program Files or a network/cloud-only folder.
- **The app list is empty:** Open the Phone tab and choose **Refresh apps**.
- **The Browser Helper does not work:** Confirm that you loaded the folder containing `manifest.json`, then pair it again.
- **You need the full feature guide:** Open [README.html](README.html) or [README.txt](README.txt).

## Project contents

- `Dynamic-Island-Phone-Preview-15.zip` — Windows app package, including the executable
- `Browser Helper/` — optional browser extension
- For tray updates, use the matching verification files **inside the ZIP**, not the older files in the repository root.
- `README.html` and `README.txt` — full documentation

