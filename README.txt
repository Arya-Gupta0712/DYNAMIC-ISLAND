Dynamic Island


Try it without replacing your Island

JARVIS can suggest Windows apps by name without typing open, and it finds more
eligible apps from Windows and the Start menu. This is also the first preview
that can apply future Island update ZIPs itself.

Add the updater once

1.  Right-click the old Island tray icon (look under ^) and choose Quit
    Dynamic Island.
2.  Right-click this ZIP and choose Extract All, or extract the ZIP to a
    temporary folder if you already have a permanent Phone Preview location.
    For that one-time upgrade, copy Dynamic Island Phone Preview.exe over the
    older Phone Preview EXE in its writable folder. Don’t replace your
    original non-preview Island app.
3.  Open the updated EXE. You can make a shortcut to this copy and keep it for
    future versions. Your Phone Preview settings, workspaces, and saved
    contacts stay where they are. Startup is disabled in this preview; your
    original startup entry is untouched.

Use 64-bit Windows 10 (1809 or newer) or Windows 11. No installer, Rainmeter,
or PowerShell is required. The EXE is not Windows code-signed; only run a copy
you trust, and do not disable Windows security.

Apply future updates from the tray

1.  Download a newer Island update ZIP and leave it zipped.
2.  Right-click the Island tray icon and choose Install update ZIP…. Select
    the ZIP from a local drive.
3.  Review the version shown and choose Yes. Island verifies that the package
    was signed for this app and is newer, then closes and restarts at the same
    EXE path. You don’t extract the ZIP, change the shortcut, or move your
    settings. The updater does not download files automatically. It updates
    the main EXE only, not the optional Browser Helper files.

Use an extracted, writable local folder, not Program Files, a network drive,
or a cloud-only location. If the update cannot be applied, reopen Island from
the same shortcut. Check the preview number by hovering over its tray icon.

Android Phone tab

Choose the coral dot, press Ctrl+8 while the Island has focus, or right-click
the tray icon and choose Open Phone panel. In Setup, choose the adb.exe you
already use from Google Platform-Tools. Keep all files in its extracted
folder.

Connect over Wi-Fi

1.  Put your own PC and unlocked Android on the same trusted private Wi-Fi. On
    the OPPO, open Settings → System & update → Developer options → Wireless
    debugging and turn it on.
2.  If this PC is already listed under Paired devices, skip Pair. Otherwise
    tap Pair device with pairing code on the phone. Use the Pairing IPv4,
    Pairing port, and six-digit Code in the Island’s Wi-Fi setup. Click Pair
    while the popup is open. The masked code clears on submission; don’t share
    it in chat.
3.  Close the popup. On the phone’s main Wireless debugging screen, find IP
    address & port. Enter those two values separately in the Connection boxes,
    without the literal IP: label. The pairing code is not a port.
4.  Click Connect. Check verifies an already-established connection. If the
    connection port changes, use the new one; normally there is no need to
    pair again.

Use your own trusted network. If the network blocks devices from reaching each
other, use private home Wi-Fi or USB, not firewall changes. Turn Wireless
debugging off when you’re done or use Paired devices → Forget to remove
approval. Google’s wireless debugging guide

Connect over USB

In Setup, choose USB. Connect your unlocked Android with a data cable, turn on
USB debugging on the phone, and approve your own PC when prompted. Click Check
USB connection. Unplug additional Android devices if needed. The Island’s tool
selections and connection fields are session-only.

Browse, open, and page through apps

-   Close Setup and choose Refresh apps. Search by app name or Android
    package. Click a tile to open the app on the unlocked phone.
-   Scroll the mouse wheel over the app tiles for the next or previous page
    without leaving the Phone tab. The on-screen arrows and Page Up / Page
    Down in the search field also work. Outside the tile area, the wheel
    switches tabs normally.
-   Common apps such as Spotify, WhatsApp, and YouTube have larger brand
    badges. OPPO and Android apps such as Settings, Camera, and Files have
    illustrated icons. Unknown apps get a colored initial. Icons are bundled,
    not extracted from Android.
-   Common apps show readable names without scrcpy. A ~ before a name means it
    was inferred from the package, not read from the phone. For actual Android
    labels, select scrcpy.exe under Setup from the official scrcpy Windows x64
    ZIP, then refresh. Only enabled launchable apps in the primary Android
    profile appear. Refresh after reconnecting or changing installed apps.

Mirror and type

Extract the whole scrcpy ZIP and select Choose scrcpy.exe… in Setup. Unlock
your phone, check its connection, and choose Mirror & type. The Phone tab
stays inside Island; the live screen opens in a separate mirror. Click any
supported text field and use the PC keyboard. Some protected screens block
capture or input. There is no record, audio forwarding, or automatic clipboard
synchronization. Choose End mirror or close the mirror when done; the session
also ends when Island quits or after 30 minutes.

Move around the Island

Hover over the top-center clock and battery pill to expand it. Moving off or
switching windows folds it back. VALORANT protection hides it while the game
is in front. Use the three-dot button to show the five colored tabs again;
they fade automatically. Hover transitions follow your Windows animation
setting.

  Shortcut while focused   Panel
  ------------------------ -----------------------------------------
  Ctrl+1                   JARVIS
  Ctrl+2                   Media (default)
  Ctrl+3                   AI setup (also available inside JARVIS)
  Ctrl+4                   Shelf
  Ctrl+7                   Workspaces
  Ctrl+8                   Phone

Scroll over the JARVIS chat to read earlier messages and over Phone app tiles
to change pages. The wheel switches tabs elsewhere on the Island. Shift+wheel
scrolls supported panels. The Island tray has shortcuts for Phone, JARVIS,
Quick Switch, Drop Lab, and more.

JARVIS commands and AI answers

Press Ctrl+. or choose Open JARVIS in the tray. Type a command or question in
the same box and press Enter. Exact app names such as Spotify and Brave open
those apps (or switch to a matching open window). A question like
What is Spotify? goes to AI. If an app name is also an Island command, use
open <app name> or the app library inside Workspaces; use ask <question> if
you want AI to discuss a command instead of running it.

-   App completion: Type br and press Tab for Brave if installed. Press Tab
    again to cycle between matches, or try teams for Microsoft Teams. Neither
    Tab nor Shift+Tab opens anything; press Enter or Send to open a suggested
    app. Exact app names still work without pressing Tab. Installed app names
    can take a moment to load when JARVIS first opens.
-   Command completion: Type ph and press Tab to fill phone. Press again to
    cycle to phone status, phone help, and other matches. Try sw for
    switch to, open br for matching apps, show tab wo for Workspaces, or b for
    the Brave search shortcut. Shift+Tab cycles backward and Esc restores what
    you typed. Only Enter or Send runs the selected command.
-   Scroll and history: ↑ / ↓ recalls typed entries; the mouse wheel over chat
    or Page Up / Page Down reads earlier replies. Help shows the command
    reference and Clear clears the session chat.
-   AI setup supports Gemini, OpenAI, Anthropic, Groq, and OpenRouter. Enter
    your own API key only in the masked field. Pasted keys and chat history
    aren’t saved to disk. Questions and recent AI answers go to your selected
    provider; billing and limits depend on that provider. Local commands and
    results aren’t included in AI chat context, and an AI reply cannot run an
    action. Type cancel AI to stop an active answer.
-   Assistant → Rename assistant changes the JARVIS heading and tray label,
    not the Island’s name. Save a name up to 24 characters or choose Reset to
    JARVIS.
-   Assistant → Voice settings previews and selects a compatible installed
    Windows voice and pace. voice on and voice off toggle short local spoken
    replies. Voice is off on every launch. It does not use the microphone or
    read your typed text, phone details, or AI replies aloud.

  -----------------------------------------------------------------------------
  Examples                               What you’ll get
  -------------------------------------- --------------------------------------
  Spotify, open Notepad, switch to Brave Open an eligible Windows app or focus
                                         a unique existing window

  minimize Notepad, maximize Brave,      Ordinary Windows controls; fullscreen
  fullscreen Brave, restore Brave        maximizes within the Windows work
                                         area, not F11

  close Notepad                          Normal close; the app may ask to save

  park Notepad, restore parked windows   Minimize a verified window for later
                                         and restore parked windows

  open workspace Chill, open site        Open a saved workspace or exact saved
  example.com                            website; add the site in Workspaces
                                         first

  show tab workspaces, open media tab,   Open Island panels and tools
  open Drop Lab, open Lyrics Studio,     
  open Rewind                            

  open Wi-Fi settings, open Bluetooth    Open the relevant Windows Settings
  settings, open sound settings, open    page without changing it
  display settings                       

  play, pause, next track, previous      Control the selected Media source
  track                                  

  set volume to 30%, mute Spotify        Control Windows output or Spotify
                                         audio

  show time, show battery, now playing   Check local status

  bs valorant patch notes                Open a Brave Search results page in
                                         the installed Brave browser

  explain binary search with a quick     Get an answer from the selected AI
  example                                provider

  phone, phone status, phone help, set   View or set up the currently selected
  up phone wifi, set up phone usb        Android connection

  open phone Spotify, force stop phone   Launch an exact app from the current
  Spotify                                Phone catalog, or stop one of the
                                         supported media apps

  contacts, call Mom, call +number       Manage local contact shortcuts or
                                         request a carrier call on connected
                                         Android

  dial phone +number, open phone link,   Preview the dialer, open Windows Phone
  call options                           Link, or see calling instructions
  -----------------------------------------------------------------------------

Brave search: Type bs and your terms. Results open via Brave Search in Brave
in its standard Windows location, not in another browser. The Island doesn’t
keep the terms in its transcript or send them to AI. Brave Search receives the
query and Brave may record it in its own history.

Phone commands: Refresh the Phone app list before using app names or Tab
completion. Force-stop is limited to verified Spotify, YouTube, YouTube Music,
and Netflix installs. No commands use a microphone, wake word, or arbitrary
shell. Floating lyrics are desktop-only and may hide while the tray or Quick
Settings is open.

Call saved contacts from JARVIS

1.  Connect your unlocked Android under Phone → Setup by Wi-Fi or USB. Use
    Check or Connect to authorize that connection for direct calls. If you
    unplug or reconnect the phone, switch devices, or restart ADB, check it
    again. The phone needs an active calling service; Android may restrict
    direct calls or show a SIM choice.
2.  Open JARVIS → Assistant → Contacts or type contacts. Add a name such as
    Mom and an international phone number starting with + and the country
    code. This is a new local address book. It does not import the phone’s
    contacts.
3.  Type call Mom and press Enter to request the call. To browse names first,
    type call (including the space) and press Tab; type part of a name, as in
    call mo, to narrow the list. Use Shift+Tab to go backward. Tab selects a
    suggestion; Enter or Send starts the request.
4.  call +number can also request a call. If you only want to review a number
    and decide on the phone, use dial phone +number instead. call pc and
    open phone link just open Phone Link.

call uses Android’s supported direct call action. JARVIS does not change
permissions, retry calls, or confirm that a call connected. If Android blocks
it, use the manual dialer; if the request status is uncertain, check your
phone before trying again. Service and emergency dialing are not supported.
Calls may use your carrier plan. WhatsApp calling is separate and still starts
inside WhatsApp.

Saved names and numbers are protected by Windows for your current Windows user
on this PC. They are not sent to AI or spoken aloud; JARVIS sends only the
chosen number to Android for an explicit call. The phone may record calls in
its normal call history.

WhatsApp audio and video calls

-   Type whatsapp audio Maya on pc or whatsapp video Maya on phone in JARVIS.
    For phone, first connect your unlocked Android through the Island’s Phone
    tab.
-   A name opens WhatsApp on the requested device. Find the contact in
    WhatsApp. A full international number prefixed by + can open a chat
    through WhatsApp’s official click-to-chat link. That link includes the
    number and may appear in browser history. The Island keeps the contact or
    number out of its command transcript and AI requests.
-   Review the recipient and click the voice or video icon in WhatsApp to
    start. No call is placed automatically. For Windows, install and sign in
    to WhatsApp Desktop if the browser does not show the call buttons.
    WhatsApp needs mic access for audio and a camera for video.

Media, lyrics, and audio

Media picks a Windows media source, then controls playback, progress, volume,
and artwork when the source provides it. Sound also has per-app volume.
Headphone Guard pauses Spotify on a reported headphone disconnect when Windows
exposes the output change. Media → gear opens Afterglow for floating lyrics,
placement, themes, and ambient edge glow. Use a matching LRC file or opt in to
lookup for lyrics. Lyrics Studio changes text appearance. Spotify Rewind shows
local observations, not imported account history.

Desktop tools

-   Shelf keeps references to local files; removing a card doesn’t delete the
    original. Drop Lab prepares copies or exports.
-   Workspaces → App library → + Pin app lists installed/running apps or lets
    you browse for a local executable or supported shortcut. Use ‹ Workspaces
    to return. The separate Calendar tab is gone; type date in JARVIS to show
    today’s date.
-   Workspaces → + New groups pinned apps, folders, and websites. Use Edit,
    Rename, Delete, or Open workspace. Window snapshots restore positions of
    supported windows, not unsaved document content.
-   Browser Helper is an optional extension to reuse an exact already-open
    tab. Websites still open normally without it. Preview pairing is separate;
    do not remove your original extension setup just to test.
-   Quick Switch (tray or Ctrl+Alt+Space), Window Parking, and Live Cutouts
    switch, minimize/restore, or display live thumbnails of eligible windows,
    respectively.

The separate Phone Remote

Phone Remote is the opposite direction from the Phone tab: start it from the
tray if you want a phone browser to control your PC. Only pair your own device
on trusted Wi-Fi and stop it after use. It does not use Wireless debugging.

Files and credits

This ZIP contains Dynamic Island Phone Preview.exe, this guide as README.html
and README.txt, the optional Browser Helper, and two small files the app uses
to verify the update version and signature. It includes no Island source,
credentials, or device addresses. ADB and scrcpy are separate downloads. Some
icon art is from Simple Icons v2.17.1 (CC0); the marks belong to their owners.

The automated tests and Windows x64 build were checked. Live Windows app
launch, update and restart, and Android behavior were not tested on a physical
device here.
