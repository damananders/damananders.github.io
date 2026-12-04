# Henrea & Ramses: The No-AI How-To Guide

**Second edition, written for total beginners.** Last full sweep: 2026-12-04.

This is one big manual. It explains, in plain words, how a person with **no AI help** could do everything the Henrea & Ramses project has done: every game taken apart, every mod menu, every app, the WoW server, the PlayStation launcher, the website, the Discord, the Twitch kit and the Fortnite island.

You do **not** need to know anything to start. If you can download a program and double-click it, you can follow this guide. Every strange word is explained the first time it shows up, and there is a glossary (a word list) in Part 0.

---

## How to read this guide (read this first, it is short)

1. **Go slowly.** Do one numbered step. Then do the next one. Never skip ahead.
2. **Every step is one action.** "Click X." "Type Y." "Press Enter." If a step seems to have two actions, do them in the order written.
3. **Look for the checks.**
   - **You should see:** tells you what the screen should look like after the step.
   - **If not:** tells you what to do when it doesn't.
   If you see what you should, move on. If not, do the "If not" part before going further.
4. **Boxes that start with "What is ..." explain a word.** You can skip them if you already know the word.
5. **Text in `this font`** is something you type exactly, or a file name, or a folder path. Copy it letter for letter. Capital letters, spaces and slashes all matter.
6. **`<you>` means "put your own thing here".** For example `C:\Users\<you>\Documents` means your own Windows user name goes where `<you>` is. Do not type the `<` and `>` signs.
7. **Big projects take weeks or months.** The guide shows you the path. Each project section says roughly how big it is.
8. **If you feel lost, go back to Part 0 and Part 1.** Everything else is built on those two parts.

### How every project section is laid out

Every project section has the same three parts, in this order:

1. **Motive / goal:** why the project exists and what "finished" means.
2. **Brief description:** what was actually built, in a few sentences.
3. **The guide:** what you need, then the steps, then the mistakes to avoid ("gotchas"), then where the files live.

### Keeping this guide alive (for project threads, not for readers)

This guide is a living document. Any thread that ships a change, a new step or a new directive updates its own section here in the same turn and adds one line to the changelog (Appendix B). Re-read the file just before editing (other threads write to it too, and the last write wins). Edit only your own section. Never paste secrets, passwords, tokens, keys, private web addresses, IP addresses or personal data into it.

---

## Contents

- **Part 0. Start here:** the start-here path, the safety code, the glossary
- **Part 1. Setting up your PC:** installs, click by click, and the project habits
- **Part 2. Taking games apart (reverse-engineering targets)**
  - 2.1 Toy Story 3 (the first target and the method "bible")
  - 2.2 Let It Die (offline game, own server clone, secret menus)
  - 2.3 Toy Story: Retro Roundup (the packaging reference)
  - 2.4 Gears of War: E-Day (a protection wall used as a parts bin)
  - 2.5 Gears of War: Insane Anthology (four Xbox 360 games in one shell)
  - 2.6 Black Ops 2 rebuild, then BO2 on the BO3 engine
  - 2.7 Call of Duty: Ghosts (the "BO2 philosophy" meets a wall)
  - 2.8 Defiance and Loadout (feasibility only)
  - 2.9 Wolfenstein: Youngblood (a mods panel without touching the exe)
  - 2.10 Dissidia Final Fantasy (a PSP game turned into a PC exe)
  - 2.11 Cyberpunk 2077 (a mod menu with community frameworks)
  - 2.12 Mafia: Definitive Edition (the TEMPLATE for every native mod menu)
- **Part 3. AndersCraft, the private WoW server**
  - 3.1 The server itself
  - 3.2 The Control Panel app
  - 3.3 The sign-up page and the realm status lights
  - 3.4 AndersCraft Studio, the free server editor
- **Part 4. PlayStation projects**
  - 4.1 AnyPS, the emulator launcher
  - 4.2 EveryPS - Native, our own console cores
- **Part 5. The apps**
  - 5.1 Ramses, the self-hosted AI agent (PC and phone)
  - 5.2 P.R.E.H.A., the rebuild mode inside Ramses
  - 5.3 AndersMod Studio, the live modding tool
  - 5.4 DMA Web Studio, the website editor
- **Part 6. The website and the community**
  - 6.1 The website hub (damananders.com)
  - 6.2 Accounts, email, captcha and donations
  - 6.3 The owner control panel and the rewards panels
  - 6.4 Wiki-Chip Dex (the games catalog, once called Rate-O-Pedia)
  - 6.5 The Arcade (Supreme Lobbing, Wizard of the Sprint and friends)
  - 6.6 The Discord server
  - 6.7 The Twitch channel kit
- **Part 7. Fortnite: Pier Pressure (UEFN)**
- **Part 8. Housekeeping**
  - 8.1 The Halls (planning room) and its how-tos
  - 8.2 Disk cleanup
  - 8.3 The project rules in one place
- **Appendix A. Tool shelf**
- **Appendix B. Changelog of this guide**

---

# Part 0. Start here

## 0.1 The start-here path

Do these in order. Each one points to a part of this guide.

1. Read **0.2 The safety code** below. It is the most important page in the guide.
2. Skim **0.3 The glossary** so the words are not scary later.
3. Do **Part 1, sections 1.1 to 1.4** (Windows basics and the terminal, winget, 7-Zip, backups). These take about an hour.
4. Do **Part 1, section 1.5** (Git, GitHub Desktop and a GitHub account).
5. Pick ONE project you care about. Go to its section. At the top of its guide it lists what to install. Install only those things from Part 1.
6. Follow that project's steps one at a time.
7. When something breaks, read the project's "Gotchas" list first. Most problems are already listed there.

**Good first projects for a beginner**, easiest first:
- **8.1** Windows 11 classic right-click menu (15 minutes, fully undoable).
- **6.7** Twitch channel kit (no code).
- **4.1** AnyPS, just the "use it" part (download, add your own games).
- **2.11** Cyberpunk 2077 mod frameworks (download and copy files).
- **3.1** AndersCraft server (a big one, but every step is a known recipe).

**Hardest projects** (months of work, need programming): 2.1, 2.2, 2.5, 2.6, 4.2, 5.1.

## 0.2 The safety code (do not skip this)

These rules came from the director and apply to every project. If a step anywhere in this guide seems to break one of them, the rule wins and the step is wrong.

1. **Only software you own.** You only take apart games and programs you bought or got legally.
2. **Personal and educational use.** You don't sell it and you don't share the game's files.
3. **Never share game files, BIOS or firmware.** A BIOS is the start-up program inside a console. Firmware is the console's system software. You dump (copy) your own; nobody ships them. Mods are "overlays": small add-ons that need the owner's original game to work.
4. **Never affect other players.** Single-player or offline only. Never use mods or memory tools in online matches.
5. **Static first.** "Static" means reading files on disk without running them. Always read and understand first. "Dynamic" means running the program and watching it. That only happens on a separate copy, with the internet cut off for that copy, and anti-cheat not running, after the owner says yes.
6. **Never run reverse-engineering tools while a game with anti-cheat is open.** Anti-cheat (for example EasyAntiCheat, "EAC") watches the whole PC and can ban you. Close that game completely first.
7. **Never defeat anti-tamper or DRM.** Anti-tamper (Arxan, Denuvo, Themida) and DRM (copy protection) are locks on the game's code. We never break them, even offline. We **route around** them: change data files, settings, scripts and memory values instead. If the only way forward goes through the lock, we stop and write it down as a "wall".
8. **Never build tools that break anti-cheat or DRM.**
9. **Secrets never leave the PC.** Passwords, tokens and keys are never pasted into chats, documents, screenshots or code that gets shared.
10. **Back up before changing anything.** Every time. Then you can always undo.
11. **Never fix a problem by removing something the owner asked for.** Find the real cause.
12. **Don't test a game while someone is playing on the PC.**

> **Topics this guide deliberately does not explain.** Some project threads ran into protection or licence-handling code (for example Steam's DRM wrapper, Arxan, Denuvo, console encryption keys, and licence files for console games). This guide mentions where those walls were, and says "out of scope". It never explains how to get past them. That is on purpose.

## 0.3 Glossary (word list)

Words are grouped by topic. Each one has a plain meaning.

### Computer basics
- **File:** one saved thing, like a photo or a program.
- **Folder:** a box that holds files. Also called a directory.
- **Path:** the address of a file or folder, like `C:\Users\<you>\Documents\notes.txt`. Each `\` means "go inside".
- **Drive:** a disk. `C:` is usually the main one. `D:` is often a second, bigger one.
- **File extension:** the letters after the last dot in a file name, like `.exe` or `.zip`. They tell Windows what kind of file it is.
- **exe:** a program you can run by double-clicking it.
- **DLL:** a helper file that programs load. Games load many DLLs when they start.
- **zip / 7z:** a single file that holds many files, squeezed smaller. 7z is 7-Zip's format.
- **Install:** copy a program onto your PC so it works.
- **Portable:** a program that runs from its folder without installing.
- **Admin / administrator:** the Windows account level that can change system settings. Some steps need "Run as administrator".
- **Terminal / command line:** a window where you type commands instead of clicking. Windows has two main kinds: **PowerShell** (blue or black, newer) and **Command Prompt** or **cmd** (black, older).
- **Script:** a text file full of commands that run one after another. `.ps1` files are PowerShell scripts. `.bat` files are Command Prompt scripts.
- **Environment variable:** a named setting Windows keeps for programs, like `JAVA_HOME`.
- **Registry:** Windows' big settings database.
- **Process:** a running program. Task Manager lists them.
- **Hash / checksum / SHA-256:** a long fingerprint of a file. If even one byte changes, the fingerprint changes. Used to prove a download is exactly right.

### Code and building
- **Source code:** the human-readable text a program is made from.
- **Compile / build:** turn source code into a program (exe or DLL).
- **Compiler:** the tool that compiles.
- **C, C++, C#, Python, JavaScript, Lua, PHP, SQL, Verse:** programming languages. C# is used for most of our apps. C++ is used for game DLLs and the WoW server. Python is used for quick tools. JavaScript is used for websites. SQL talks to databases. Lua is a small language many games use inside. Verse is Fortnite's language.
- **.NET:** Microsoft's toolkit for C# programs.
- **WPF:** a way to make Windows desktop apps with .NET.
- **Visual Studio:** Microsoft's big program for writing and building C++ and C# code.
- **Git:** a tool that remembers every version of your project. Each saved version is a **commit**.
- **Repository / repo:** a project folder that Git tracks.
- **Branch:** a separate line of work inside a repo, so you can try things without breaking the main line (called `main`).
- **GitHub:** a website that stores Git repos online.
- **Push:** send your commits up to GitHub. **Pull:** bring others' commits down. **Fetch:** check GitHub for new commits without merging them yet.
- **Pull request (PR):** a request to merge a branch into `main`, where changes can be reviewed first.
- **Merge:** combine one branch into another.
- **Checks (CI):** automatic tests GitHub runs on every pull request. "Green" checks mean they passed.
- **Worktree:** a second working folder for the same Git repo, so you can work on a clean copy without disturbing half-done work.
- **Release:** a published version of a program on GitHub, with files to download.
- **Test:** a small program that checks your program does the right thing.
- **Clean-room:** writing your own code from a description of what something does, without copying anyone's code.
- **License (licence):** the legal rules for using someone's code. MIT = very free. GPL = if you share a program built on it, you must share your source under GPL too. "No license" = you may not copy it.

### Reverse engineering ("RE")
- **Reverse engineering:** working out how a finished program works, from the outside in.
- **Disassembler:** turns a program's machine code into a list of simple instructions (assembly).
- **Decompiler:** goes one step further, turning those instructions back into something that looks like source code.
- **Ghidra:** a free disassembler and decompiler made by the US NSA. Our main RE tool.
- **REA ("Reverse Engineer Anything"):** a tool pack that lets an assistant drive Ghidra. A no-AI person uses Ghidra directly.
- **Address:** a number that names one spot in a program's memory, written in hex like `0x140253110`.
- **Hex (hexadecimal):** counting in 16s (0-9 then A-F). `0x` in front means "this is hex".
- **Byte:** the smallest normal unit of data, a number from 0 to 255.
- **Offset:** how far into a file something is, in bytes.
- **Hex editor:** a tool that shows and edits a file's raw bytes.
- **Format:** how a file's bytes are arranged. "Decoding a format" means working out that arrangement.
- **Round-trip:** read a file into your tool, then write it back out. If the output is byte-identical to the input, your tool understands the format fully.
- **Bytecode / script VM:** many games run their own little languages. The compiled form is bytecode, and the engine part that runs it is a virtual machine (VM).
- **Hook:** a small change that makes the game call your code at a certain moment.
- **Proxy DLL:** a DLL you put in the game folder with the same name as one the game expects (like `dinput8.dll`). The game loads yours; yours passes every real request on to the real one and also starts your mod. Removing the file removes the mod.
- **Memory editing:** changing a number (like health) while the game runs.
- **Pointer:** an address stored inside memory that points to another address.
- **NOP:** "no operation". Replacing an instruction with NOPs makes it do nothing.
- **Oracle:** a trusted reference program you compare against. If your version does something different from the oracle, you've found a bug.
- **Emulator:** a program that pretends to be a console so console games run on PC.
- **Recompilation (recomp):** translating a console program's machine code into PC code ahead of time, so it runs natively.
- **FMV:** a pre-recorded video inside a game (intros, cutscenes).
- **VRAM / video memory:** the memory on your graphics card.
- **Rasterizer:** the part of a graphics system that turns triangles into pixels.
- **JIT:** "just in time" translation of console code into PC code while it runs, for speed.
- **Save state:** a snapshot of an emulated console's whole memory, so you can resume at that exact moment.
- **Anti-cheat:** software that watches for cheating in online games (EAC, BattlEye, VAC and others).
- **Anti-tamper / DRM:** locks on a program's code or copy protection (Denuvo, Arxan, Themida, Steam's DRM wrapper).

### Servers, web and databases
- **Server:** a program that answers requests from other programs (clients).
- **Client:** the program players run, like the WoW game itself.
- **Port:** a numbered "door" on a PC that a server listens on, like 3724.
- **Database (DB):** an organized store of data in tables. **MySQL** and **MariaDB** are database programs.
- **Table / row / column:** a table is like a spreadsheet; each row is one entry; each column is one kind of value.
- **SQL file:** a text file of database commands.
- **Localhost / 127.0.0.1:** "this same PC".
- **Tunnel:** a service (like ngrok or Tailscale) that lets the internet reach a program on your PC safely without opening router ports.
- **Static website:** a site made of plain files (HTML, CSS, JavaScript) with no server code. GitHub Pages hosts these for free.
- **HTML / CSS / JavaScript:** page structure / page looks / page behaviour.
- **Supabase:** an online service that gives a website a database, sign-in and small server functions.
- **Edge function:** a small server program on Supabase that the website calls.
- **Domain:** a website name like damananders.com. **DNS:** the internet's address book that points a domain at a server.
- **Cache:** a saved copy kept to go faster. Browsers cache pages, so you sometimes need a **hard refresh** (Ctrl+Shift+R or Ctrl+F5) to see new changes.
- **API:** a set of commands one program offers another.
- **API key / token:** a secret password for an API. Never share it.
- **CORS:** a browser rule that blocks a website from reading answers from a different web address unless that address allows it.

- **MPQ:** World of Warcraft's archive format. Patches are MPQs that override the game's own files.
- **DBC:** a World of Warcraft data table file (spells, titles, races ...). The client and the server each have their own copies.
- **GM:** "game master", an admin account inside the WoW server.
- **SOAP:** a way for a program to send console commands to the WoW server over the network.
- **Realmlist:** the one-line file (`realmlist.wtf`) that tells the WoW client which server to connect to.
- **Module:** an add-on for AzerothCore, dropped into its `modules` folder and built with it.

### Project words
- **Director:** the owner of the project, who makes the calls.
- **Thread:** one workstream (one project chat).
- **Green / "green":** the director's word for "approved, go ahead" (for example, merge a PR).
- **NSD:** "nonstop directive". Keep going to the next phase without stopping to ask.
- **Wall:** a point where the only way forward breaks the safety code, so work stops there.
- **Feasibility:** a study of what can be done and how, before building.
- **Mothership:** the director's PC.
- **Two-form package:** every finished game target ships as (1) a portable copy and (2) a drop-in mod for the original install.
- **Sandbox:** a separate test copy that can't hurt the real one.
- **HANDOFF.txt:** a file in each project folder saying exactly where work stopped and how to resume.

---
# Part 1. Setting up your PC

**Motive / goal.** Every project uses the same tools on the same kind of PC. Set them up once, the right way, and every later section gets shorter.

**Brief description.** A Windows 11 gaming PC with a second big drive. You learn to open folders and terminals, then install the toolbox: 7-Zip, Git, GitHub Desktop, Visual Studio, .NET, Python, Node.js, Java plus Ghidra, a database, and a few more. Then you learn the project habits: backups, packaging and publishing.

> **The PC this was all built on ("Mothership"):** Windows 11, Intel i5-12600K processor, NVIDIA RTX 5070 graphics card with 12 GB of video memory, 32 GB of RAM, a `C:` drive for Windows and programs, and a big `D:` drive for games, servers and archives. You don't need the exact same PC. A recent gaming PC with 16 GB RAM or more works for most projects. Local AI models (Ramses) and the PS2/PS3 work want a strong graphics card.

## 1.1 Windows basics you'll use constantly

### Open File Explorer
1. Press the **Windows key** and **E** together.
   - **You should see:** a window with folders like Documents and Downloads on the left.

### Show file extensions (very important)
1. In File Explorer, click **View** at the top.
2. Click **Show**.
3. Click **File name extensions** so it has a tick.
   - **You should see:** names like `setup.exe` instead of just `setup`.
   - **If not:** you're on an older Windows. Click **View**, then tick **File name extensions** in the ribbon.

### Go to a folder by typing its path
1. In File Explorer, click once in the **address bar** (the long box at the top that shows where you are).
2. Type the path, for example `D:\AnyPSLibrary`.
3. Press **Enter**.
   - **If not** found: the folder doesn't exist yet, or you typed it wrong. Check every letter.

### Open a terminal in a folder
1. Go to the folder in File Explorer.
2. Click in the address bar.
3. Type `cmd` and press **Enter**.
   - **You should see:** a black window whose last line ends with that folder's path and a `>`.
   - This is Command Prompt. To get PowerShell instead, type `powershell` in step 3.

### Open a terminal as administrator
1. Press the **Windows key**.
2. Type `Terminal`.
3. **Right-click** "Terminal" in the results.
4. Click **Run as administrator**.
5. Click **Yes** on the "Do you want to allow this app to make changes" box.
   - **You should see:** a window titled "Administrator: Windows PowerShell".

> **PowerShell vs Command Prompt.** Some commands in this guide say "in cmd". Some say "in PowerShell". They are not the same. For example, the `<` sign that feeds a file into a program works in cmd but not in PowerShell. When a step says which one, use that one.

> **Running a .ps1 script.** Windows blocks `.ps1` scripts by default. When a step says to run one, use: `powershell -ExecutionPolicy Bypass -File "<full path to the script>.ps1"`. This only allows that one run. It doesn't change your PC's settings.

### Find what's using space, and what's running
- **Task Manager:** press **Ctrl + Shift + Esc**. The **Processes** tab shows running programs. To stop one: click it, then **End task**.
- **Disk space:** in File Explorer click **This PC**. Each drive shows a bar of how full it is.

### Power settings (for servers)
1. Press the **Windows key**, type `Power, sleep and battery settings`, press **Enter**.
2. Set **When plugged in, put my device to sleep after** to **Never**.
   - **Why:** locking your PC (Windows key + L) keeps servers running. Sleep stops everything.

## 1.2 winget: install programs by typing one line

> **What is winget?** Windows' built-in app installer for the terminal. One line installs a program from its official source.

1. Open a terminal (any kind).
2. Type `winget --version` and press **Enter**.
   - **You should see:** a version number like `v1.9...`.
   - **If not:** open the **Microsoft Store**, search **App Installer**, click **Get** or **Update**, then try again.

Every later install that uses winget looks like this: `winget install --id <Name> -e`. The `-e` means "exact name". If Windows asks for permission, click **Yes**.

## 1.3 7-Zip (packing and unpacking archives)

1. Open a terminal.
2. Type `winget install --id 7zip.7zip -e` and press **Enter**.
3. Wait until it says **Successfully installed**.
4. Right-click any `.zip` or `.7z` file.
   - **You should see:** a **7-Zip** entry in the menu (on Windows 11 it may be under **Show more options**).

**Testing an archive** (do this before you ever delete the originals):
1. Open a terminal in the folder with the archive.
2. Type `"C:\Program Files\7-Zip\7z.exe" t MyArchive.7z` and press **Enter**.
   - **You should see:** `Everything is Ok` at the end.
   - **If not:** the archive is broken. Make it again. Do not delete the originals.

## 1.4 Backups (the habit that saves you)

Before you change any game, server or project:
1. Make a folder called `_backups` next to it (or use `D:\Archives` for big ones).
2. Copy every file you're about to change into it, inside a folder named with today's date, like `2026-12-04`.
3. For a whole folder, right-click it, choose **7-Zip**, **Add to archive...**, pick **7z**, click **OK**. Then test the archive (1.3).
4. For a database, use a dump (see Part 3).

## 1.5 Git, GitHub and GitHub Desktop

> **Why:** every app, tool and the website live in Git repos. Git lets you undo anything and publish safely.

### Make a GitHub account
1. Open your web browser and go to `github.com`.
2. Click **Sign up** and follow the boxes.
3. Turn on two-factor sign-in when it offers. (Settings, Password and authentication.)

### Install Git
1. In a terminal type `winget install --id Git.Git -e` and press **Enter**.
2. Close the terminal and open a new one.
3. Type `git --version` and press **Enter**.
   - **You should see:** `git version 2.x...`.

### Install GitHub Desktop (the clicking way to use Git)
1. Type `winget install --id GitHub.GitHubDesktop -e` and press **Enter**.
2. Open **GitHub Desktop** from the Start menu.
3. Click **Sign in to GitHub.com** and finish signing in in the browser.

### Clone (download) a repo
1. In GitHub Desktop click **File**, then **Clone repository**.
2. Pick the repo from the list, choose a local folder, click **Clone**.

### Save and publish your changes (the "push walkthrough")
1. Open **GitHub Desktop**.
2. Top-left, click **Current repository** and pick your repo.
3. Check **Current branch** says `main` (or the branch you want).
4. Click **Fetch origin** first. If it turns into **Pull origin**, click it. (This brings down other people's changes first.)
5. Changed files show on the left. Type a short **Summary** at the bottom left (what you changed).
6. Click **Commit to main**.
7. Click **Push origin** (or press **Ctrl + P**).
   - **You should see:** "Last fetched just now" and no number on the push button.

### Pushing from the terminal (when a thread hands you a command)
Some project steps give you a one-line push like:
```
git -C "C:\path\to\repo" push origin main
```
Paste it into a terminal and press **Enter**.

**Rules the project learned the hard way:**
- **Never "force push"** to someone's `main` (that throws away other people's commits).
- If a push is **rejected** because "the remote contains work that you do not have", fetch and merge first, then push again:
  `git -C "<repo>" pull --rebase origin main` then `git -C "<repo>" push origin main`.
- If your local copy has unrelated half-done work, don't mix it in. Make a fresh clean copy ("worktree") from `origin/main`, put the change there, and push that branch to main: `git -C "<worktree>" push origin <branch>:main`.
- The first "Initial commit" that GitHub makes for you can show your account email. Turn on email privacy in GitHub Settings, Emails, **Keep my email addresses private**.

### Make a GitHub Release (publish a download)
This is done by hand on the website:
1. Open your repo page on github.com.
2. On the right, click **Releases**, then **Draft a new release**.
3. Click **Choose a tag**, type a version like `v1.0.0`, click **Create new tag on publish**.
4. Type a **Release title**.
5. Paste your release notes into the big box.
6. Drag your `.zip` file(s) into **Attach binaries**. Use the exact file you tested. Don't rename it or zip it again (that changes its fingerprint).
7. Click **Publish release**.
8. Right-click the file link on the release page, click **Copy link**.
9. **Verify:** download it once, check the file size matches your local file and the SHA-256 matches (next box).

> **How to get a file's SHA-256:** open PowerShell in the file's folder and type `Get-FileHash .\MyFile.zip -Algorithm SHA256`. Paste that long code into your release notes. Every time you rebuild the zip, the code changes, so update it everywhere.

> **"Stealth update":** to replace a release file without a new version: **Edit** the release, delete the old file, drag in the new one with the **same name**, click **Update release**. Then update the SHA-256 everywhere it's written.

> **Release-only public repo:** you can keep source code private and still share downloads. Make a new **public** repo with just a README, then publish Releases there.

## 1.6 Visual Studio and .NET (for all apps and C++ mods)

1. Go to `visualstudio.microsoft.com` and download **Visual Studio Community** (free).
2. Run the installer.
3. Tick these "workloads":
   - **.NET desktop development** (C# apps, WPF)
   - **Desktop development with C++** (DLL mods, servers)
   - **Game development with C++** (only if you'll do Unreal Engine work)
4. Click **Install** and wait (can be an hour).
5. Install the newest .NET SDK: in a terminal type `winget install --id Microsoft.DotNet.SDK.10 -e`.
6. Check: type `dotnet --version`.
   - **You should see:** a number starting with `10.`.

> **Adding a workload later:** open **Visual Studio Installer** from the Start menu, click **Modify** next to your Visual Studio, tick the workload, click **Modify**.

## 1.7 Python (quick tools)

1. Type `winget install --id Python.Python.3.12 -e`.
2. Open a new terminal. Type `python --version`.
   - **You should see:** `Python 3.12...`.
   - **If not:** Windows may open the Store instead. Close it. In Start, search **Manage app execution aliases** and switch off the two "python" entries, then try again.
3. To add a Python library later: `pip install <name>` (for example `pip install capstone` for disassembly, `pip install frida-tools` for live tracing of single-player games).

## 1.8 Node.js (websites, renders, tests)

1. Type `winget install --id OpenJS.NodeJS.LTS -e`.
2. New terminal, type `node --version`.
   - **You should see:** `v22...` or newer.
3. **Playwright** (a robot browser for tests and screenshots): inside a project folder run `npm install playwright` then `npx playwright install chromium`.

## 1.9 Java and Ghidra (the main reverse-engineering tool)

1. Install Java 21: `winget install --id Microsoft.OpenJDK.21 -e`. This also sets `JAVA_HOME` for you.
2. Close and reopen the terminal. Type `java -version`.
   - **You should see:** `openjdk version "21...`.
3. Go to Ghidra's official GitHub release page (search "Ghidra releases NationalSecurityAgency"). Download the newest `ghidra_..._PUBLIC_....zip` (the project used 12.1.4).
4. Right-click the zip, **7-Zip**, **Extract to "ghidra_..."**. Put the folder somewhere simple like `C:\Tools\ghidra`.
5. Double-click `ghidraRun.bat` inside it.
   - **You should see:** the Ghidra project window after a splash screen.

### Your first Ghidra look at a program (always on a COPY)
1. Make a folder like `C:\Users\<you>\MyGameREA`.
2. Copy the game's exe into it. Never work on the original.
3. In Ghidra: **File**, **New Project**, **Non-Shared Project**, choose your REA folder, name it, **Finish**.
4. Drag the copied exe into the project window. Click **OK** on the import box.
5. Double-click the imported file. Click **Yes** to analyze, then **Analyze**.
6. Wait. Big games can take 30 minutes or more. The bottom-right bar shows progress.
7. Useful windows:
   - **Symbol Tree** (left): functions and names.
   - **Listing** (middle): the assembly.
   - **Decompile** (right): C-like code of the function you clicked.
   - **Search, For Strings**: finds text inside the program. Text like error messages and menu names is the fastest way to find the code you want.
8. When you work out what a function does, click its name and press **L** to rename it. Your names are saved in the project.

> **The REA tool pack.** The project used "REA" (Reverse Engineer Anything), a tool pack that lets an assistant drive Ghidra headlessly, set up with `npx rea-agents setup`. Without an assistant, you use Ghidra's windows directly and Ghidra's own **headless analyzer** (`support\analyzeHeadless.bat`) for scripted batch jobs. The project also wrote its own tiny headless helper when big queries timed out.

## 1.10 A hex editor

1. Install **HxD** (free) from its official site, or `winget install --id MHNexus.HxD -e`.
2. Open a COPY of a file with it to see its raw bytes. The left column is the offset, the middle is hex, the right is text.

## 1.11 Databases (for the WoW server and website)

- **MySQL 8.4** (or **MariaDB**): the database program for AzerothCore. Install the version AzerothCore's docs recommend. Remember the **root password** you choose and never share it.
- **HeidiSQL** (free) is a clicking tool to look at tables: `winget install --id HeidiSQL.HeidiSQL -e`. AndersCraft Studio (Part 3.4) later replaced it.
- The command-line client `mysql.exe` comes with MySQL/MariaDB in its `bin` folder. You need it for big SQL files (Part 3).

## 1.12 Other tools you'll meet

Install these only when a project asks:
| Tool | How to get it | Used in |
|---|---|---|
| CMake + Ninja | `winget install --id Kitware.CMake -e`, `winget install --id Ninja-build.Ninja -e` | C++ builds (WoW server, Retro Roundup clone, Gears recomp) |
| Ollama | `winget install --id Ollama.Ollama -e` | Local AI models for Ramses and app helpers |
| Epic Games Launcher | epicgames.com | Unreal Engine, Fortnite, UEFN |
| Steam | store.steampowered.com | Owned games |
| PHP | `winget install --id PHP.PHP.8.3 -e` (or a portable zip) | AndersCraft sign-up page |
| ngrok | `winget install --id Ngrok.Ngrok -e` | Sign-up tunnel |
| Tailscale | tailscale.com | Private PC-to-phone network |
| Android platform-tools (adb) | Android Studio or the standalone zip | Installing phone apps |
| FModel | its GitHub page | Browsing Unreal Engine game files |
| Xenia Canary, DuckStation, PCSX2, PPSSPP, RPCS3, shadPS4, Vita3K, PCSX-Redux | each official GitHub release page | Emulation and "oracles" |

> **Downloads rule.** Only download from a program's official site or official GitHub release page. Check the publisher. The project always asked the director before downloading anything new.

## 1.13 Project habits (used everywhere)

### A workspace per target
Every game or app gets its own folder, for example `C:\Users\<you>\<Game>REA`, with:
- `notes\` (numbered notes, like `00-PLAYBOOK.txt`, `01-file-loading.md` ...)
- `tools\` (your scripts)
- `backup\` (copies of originals)
- `HANDOFF.txt` (where you stopped, how to resume, what's next)
- a Ghidra project

### The "observed vs inferred" ledger
Keep two lists in your notes: things you **saw** (proven) and things you **think** (guesses). Never mix them. When you find a mistake in your own earlier notes, cross it out and write the correction. Don't hide it.

### The two-form package (every finished game target)
1. **Portable form:** a folder or exe that runs on its own, with a README and a launcher.
2. **Drop-in mod form:** `Install-Mod.ps1` finds the original install, backs up each original file it will replace, copies the mod in. `Uninstall-Mod.ps1` puts the originals back. Run it again after the store updates or verifies the game.
3. Plus a **source archive** (your tools and notes, no saves, no game files) and a `SHA256SUMS.txt`.
4. Packages always start with a **fresh save**. Never bundle your own progress.
5. Test every archive with `7z t` before deleting anything.
6. "Carry every change": every customization you made must be in the package. No cherry-picking.

### Privacy scan before sharing anything
Before any public release, search everything you'll publish (code, screenshots, zips, even compiled DLLs, which can contain your build path) for: your Windows user name, emails, IP addresses, account names, keys and passwords. Re-take screenshots with neutral values. If old commits contain personal data, squash history into one clean commit before publishing.

### Unsigned programs and SmartScreen
Programs you build aren't "signed" (signing costs money). Windows SmartScreen will say "Windows protected your PC". Users click **More info**, then **Run anyway**. Say so in your README.

### The "studio" app look (all desktop apps)
The director's design language, used for every app: no hard 1-pixel borders and no boxy spreadsheet grids; soft shading, shadows and spacing; mixed card sizes with one featured card; rounded corners and pill buttons; line icons beside labels; roomy borderless tables with hover; frosted Windows 11 background with accent glows; **no emojis** in app UIs. Restyle one screen, show a before and after, then do the rest. Apps should be poppy and dead simple: an Easy mode first, Pro features behind a switch. Full spec: `/mnt/project-files/studio-design/STUDIO_DESIGN_LANGUAGE.md` and `STUDIO_DESIGN_MO.md`.

### Key-sending scripts
Any script that presses keys for you **must check the game window is in front before every key**. (One test script once typed about 40 keys into a web browser after a game crashed.)

### Borderless windowed
Play every game in **borderless windowed** mode so your desktop resolution never changes.

---
# Part 2. Taking games apart (reverse-engineering targets)

**Every target follows the same recipe.** Learn it here once:

1. **Feasibility, static only.** With the game closed, look at its folder. Find the engine (Unreal, Unity, custom), the protection (anti-tamper? anti-cheat? online-only parts?), the file formats, and what is loose on disk. Write it in `notes\00_FEASIBILITY.md`. Stop and let the owner pick a route.
2. **Back up the install.** Make a list of every file with its size and SHA-256 (a "manifest") and copy anything you'll change.
3. **Decode the formats you need.** Write a reader, then a writer, and prove a round-trip is byte-identical before you change anything.
4. **Make the change as data, a script, or a proxy DLL.** Never patch protected code.
5. **Test on a copy first**, then on the real install, only when the owner isn't playing.
6. **Package in two forms** with a fresh save (Part 1.13), archive the workspace to `D:\Archives`, and write `HANDOFF.txt`.

The director's mantra for this work: **"take the path of most resistance within reason"** (learn WHY things work), **"and if you hit a brick wall, lower the difficulty."**

---

## 2.1 Toy Story 3 (the first target and the method "bible")

**Motive / goal.** Learn how a whole game works from the inside, then mod it properly: change behaviour, add a real in-game Mods menu, add control rebinding, and fix broken quests. This target produced the reusable method notes (`notes\00-PLAYBOOK.txt`) every later target follows.

**Brief description.** Toy Story 3 (Steam, "Complete Edition") runs on Avalanche's Octane engine (64-bit, DirectX 12) with Lua, FMOD audio and Bink video. Its game data is about 1,900 zip files. The thread decoded how the game finds files, found that Lua is only used for data, decoded the game's own compiled script language ("SLang", files ending `.sx`), and built a full toolchain: disassembler, decompiler, assembler, compiler and repacker. On top of that it built: a native **Settings > Mods** page with multipliers (health, healing, Pixar Ball gain, gold gain, speed, jump, game speed x0.25 to x10), a **Controls+** page that lets any key, mouse button or pad button do any action, gadget hotkeys 1 to 0, a **Quests** page that abandons any active quest, and a fix so 17 Toy Box quests can be retried. All packaged as `TS3ModsMenu.zip` with install and uninstall scripts.

### The guide

**Size:** months. Needs: Ghidra (1.9), Python (1.7), Visual Studio C++ (1.6), a hex editor (1.10), Frida (`pip install frida-tools`, live tracing of this single-player game only).

**Step 1. Set up.**
1. Make `C:\Users\<you>\TS3REA` with `notes\`, `tools\`, `backup\`.
2. Copy the game exe into it and load it into Ghidra (Part 1.9).
3. Write `notes\00-PLAYBOOK.txt` as you go. It becomes your "bible".

**Step 2. Map how the game loads files.**
- The engine has a "virtual drive" (`OctaneVirtualDriveManager`) that reads `indexmapping.dat` to learn which zip holds which file. The top folder decides the zip (for example `characters\woody...` lives in `characters\woody.zip`; sound and video live loose in the `data_dx` folder; everything else in `data.zip`).
- Search Ghidra for the strings `indexmapping` and `.zip` to land in this code.
- The load order is: preload cache, then "loose file first" check, then the archive. In the retail game the loose-file switch is turned off (a leftover developer mode).
- **Two ways to mod files:** (a) repack the zip with your changed file, or (b) on a **copy** of the exe, flip one byte that turns the loose-file switch back on, so files you drop into the folder win. The project proved (b) in game.

**Step 3. Understand Lua's role.**
- Each data `.lua` runs in an empty fresh state, and the game just reads a global `Data` table into C++. So Lua here is only **data**, not behaviour.
- Behaviour lives in 165 compiled **SLang** scripts (`.sx`, header text `SLNG`) inside `scripts.zip`.

**Step 4. Decode the script format.**
- Find the loader (search the string `SLNG`). It handles a header of 10 tables, each with a count and a pointer. Table 0 is the bytecode (16-bit codes).
- Find the interpreter: a "stack VM" with 55 opcodes (instruction codes 0x00 to 0x36). Write down what each opcode does (`notes\04-slang-bytecode.md`). Opcode 0x07 marks source line numbers.
- Find the table of built-in engine functions scripts can call (a 1,750-slot hash table; 1,233 callable functions catalogued in `notes\03-slang-api.md`). Names are hashed with Bob Jenkins' lookup2 hash.
- Lesson: one opcode guessed as "==" was really a bit test ("&"). Check guesses against real scripts.
- To learn how many arguments each engine function takes, decompile every handler and cross-check with each `.sx` file's import table (639 of 654 matched; fix the rest).

**Step 5. Build the toolchain in Python** (`tools\`):
1. `sxdis.py`: disassembler (bytecode to text).
2. `sxdec.py` then `sxsrc.py`: decompiler to editable source (`.sla` files).
3. `sxasm.py`: assembler (text back to bytecode).
4. A repacker that writes Octane zips the way the game expects.
5. `sxcc.py`: a compiler that copies the original compiler's habits (block-scoped locals, include files, switch tables).
6. **Prove it:** round-trip all 165 scripts. Result: 161 byte-identical, 4 differ only in local variable names.
7. `mod.py new/build/install/uninstall/status`: one command per job. Installs always back up the originals to `TS3REA\backup`.

**Step 6. First test mod.** Change healing pickups (health x10, then 20%). Install, play, check, uninstall. Write `HOW-TO-TEST-A-MOD.txt`.

**Step 7. The Mods menu (multipliers).**
- Some things scripts can't do (like move speed), so build a **proxy `dinput8.dll`** in Visual Studio. It registers new engine functions for scripts to call (for example `ModSetMoveScale`). Lesson: the first try wrote to the wrong table and crashed; read the registration code carefully.
- Game speed: a live trace with a hardware watchpoint (single-player, offline copy) found the frame time-step value; the game clock has an unused "scaled time" mode you can switch on.
- The native menu: map the title-menu "state machine" in Ghidra (how the Game Options page adds its entries), then add a 4th entry "Mods" with a row page. It must open from the **main menu and the pause menu**, start at x1.0, only change things when the player changes them, and show an optional 5-second top-left splash listing only changed values.
- Controls: arrows change by 0.25, LB/RB by 1.00, mouse clicks on arrows work, 6 rows visible with scrolling.

**Debug lessons from this step:**
- Level scripts are **duplicated** inside 22 `worlds\<level>.zip` archives, so patch those too.
- Scripts run behind the title screen before the HUD exists. Showing text there crashes; wait until the player exists.
- A spawned actor's script attaches through `ai=` (not `anim1=`), and spawning fails without a model (give it a hidden one).
- When you can't show text, use sounds as "probes" (a cowbell sound = "this code ran").
- The game's text buffer is 256 bytes, so build long menus line by line.
- The title menu has a hidden "Debug Options" page builder.

**Step 8. Controls+, gadgets and quests.**
- Controls+: read DirectInput (keyboard/mouse) and XInput (pad) and feed them into a "virtual pad", so any input can do any action.
- Gadget hotkeys: the player script stores the gadget and restores it shortly after pocketing.
- Quests page: abandons quests using the game's own abort routine (filter out Gold Stars and View-Master).
- Quest fix: quest node graphs live in world `.mer` files (`tools\octtree.py` decodes them). 17 Toy Box quests spawned enemies on unlock instead of accept, so a retry had no enemies. Edit the graph so it respawns enemies and resets the kill counter on re-accept. **Back up saves first** to `TS3REA\backup\saves\<date>`.

**Step 9. Package.**
- `TS3ModsMenu.zip` (about 150 KB). It needs Python 3 on the player's PC.
- `install.bat` finds the Steam folder, backs up every touched file, patches only an unmodified Steam exe, and patches the 22 level archives **on the player's PC** instead of shipping 680 MB of game files. `uninstall.bat` restores. Run install again after Steam "Verify integrity".
- Test the package on a copy: the result must be byte-identical to your dev install.

**Gotchas.** Notes for resuming are in `HANDOFF.txt`. Keep chat minimal and put long write-ups in `.txt`/`.md` files.

**Where things live.** `C:\Users\<you>\TS3REA` (notes, tools, backups); package `/mnt/project-files/TS3ModsMenu.zip`; controls/quests notes `10-controls-gadgets-quests.txt`. Status: done, awaiting the director's playtest.

---

## 2.2 Let It Die (offline game, own server clone, secret menus)

**Motive / goal.** Let It Die went offline-only. Understand it fully, make it run without Steam, rebuild its built-in "offline server" as our own program, and add secret in-game mod menus. Then package it in two forms.

**Brief description.** Let It Die is an Unreal Engine 3 game (about 42 GB). Its offline patch compiled a copy of the old online server into the exe; that server reads a plain SQLite database (`masters.db`, 222 tables) and saves to zlib-wrapped JSON. The thread built: its own decompressor, table lister and save decoder; its own UnrealScript decompiler (31,000 functions, 0 errors); a replacement `steam_api64.dll` so the game runs with no Steam; a tracer that logs every server request; a Python clone of the offline server (`lidserver`) that reproduces the real replies, including exact random rolls; and three secret menus ("Shh... Super Secret Dev Menu", "Shh... Super Secret Mushroom Menu", "Shh... Super Secret Decal Lab"), plus weapon mastery to rank 250, better parries, a boot skip and a "Wipe Save Data" option.

### The guide

**Size:** months. Needs: Ghidra, Python, Visual Studio C++, SQLite browser (optional), 7-Zip.

**Step 1. Make it start cleanly.**
1. Back up the install.
2. Problem found: leftover community-mod files (one `.ini` in `BrgGame\Config` and two modded databases) failed the offline patch's file check and crashed the game after about 9 seconds. Move them to `backup\` (don't delete).
3. In Steam, right-click the game, **Properties**, **Installed Files**, **Verify integrity of game files**. This restored one modded map.

**Step 2. Map the data.**
- Packages are LZO-compressed, not encrypted. Write a decompressor and a table lister.
- `masters.db` is plain SQLite (171 of its 222 tables are named in the exe).
- The save is zlib-compressed JSON. Write a save decoder.
- Write an UnrealScript decompiler and check it against all 31,000 functions.

**Step 3. Run without Steam (on a COPY: `LIDREA\run`).**
- The game only needs four things from Steam: a player ID (it names the save folder), ownership of the "Offline Key" DLC (the owner genuinely owns it), one stats request finishing, and the language.
- Build a replacement `steam_api64.dll` that answers those four locally. Player ID order: `steamid.txt`, else the one existing save folder, else a generated local ID.
- **You should see:** the game boots to the Waiting Room hub with Steam closed.
- The first offline launch converts the save and keeps a `brggame.bak`.

**Step 4. Map the offline server.**
- In Ghidra, find the request dispatcher. It has 89 endpoints and 85 handler classes; 5 aren't served offline (login and debug ones). Write each endpoint's footprint in `notes\02-offline-server.md`.
- Add a **tracer** inside your stub DLL: it logs every request's JSON and a save diff after each call. Make a "traced" launcher. Each play session fills in more of the catalogue (11, then 18, then 28 of 89).
- The game's own type schema (in `BrgGameBase.upk`) lists 131 reply classes, 83 request structs and 4,132 record types. Dump it (`notes\04-schema.md`).

**Step 5. Clone the server (`LIDREA\lidserver`, Python).**
- It reads `masters.db` and the save JSON.
- Build a **replay checker**: feed it a recorded request and compare its save output with what the real exe wrote. Fix until identical.
- Random numbers: each server call runs on a fresh thread seeded with the current time, using Microsoft's C `rand()`, which you can reproduce exactly. Log every roll and where it came from, then match them one by one (for example a whole floor is about 450 rolls; one test matched 767 of 767).
- Floor layouts: the game's room generator uses a seeded Mersenne Twister plus its data files. Port it to Python and compare against ground truth across 1,330 cases.
- **Keep the game's own bugs** on purpose (a 1:1 clone behaves the same, bugs included).
- The client's network code has a built-in local-server mode at `http://localhost:24024/api/<name>.php`. Use it.
- A **bridge** (`lidserver\bridge.py` plus code in the DLL) sends calls to the clone. Unanswered calls fall back to the built-in server. Kill switch: delete `lidserver.on` next to the exe.

**Step 6. The secret menus.**
- The replacement DLL reroutes one UnrealScript native function and Unreal's `StaticFindObject` to find menu objects, then adds a tab.
- **Dev Menu** (17 multipliers x0.25 to x10): max HP, kill coin, splithium, bloodnium, recycle points, stamina, luck, healing, outgoing and incoming damage, defense, move speed, jump, game timescale, ammo, durability.
- **Mushroom Menu**: duration and strength per consumable.
- **Decal Lab** in Mushroom Mama's decal shop: decal power, stacking, "Decal Frenzy". Lesson: intercept the tab switch before the gacha screen builds (a blank screen crashed on Purchase).
- Values reset to x1 every launch; nothing is saved.
- Kill switch for all mods: an empty file named `lidmods.off` next to `steam_api64.dll`.

**Step 7. Gameplay additions.**
- Weapon mastery to 250, with a bonus cycle and correct XP bar. Lesson: the game's gauge expects 0 for "in range"; returning 1 caused a splash every kill.
- Parry: hold the just-guard window open a bit longer (+50 ms) and give a 2-second dizzy stun after a parry stagger (bosses immune).
- Finisher protection: during dizzy, switch on the game's own "takes no damage" flag for 0.8 s. Lesson: when a game freezes, leave it frozen and read its call stack; revert risky core changes.
- Boot skip straight to the main menu (and do the same clean-up the game does, or a beetle icon stays on screen).
- Title menu "Wipe Save Data": moves the save to a dated backup folder (undo = copy it back). Lesson: hooking a Steam callback on a background thread crashed at launch; install on the main thread.

**Stutter lessons.** A crash logger logging harmless caught exceptions (5,662 entries) caused stutter, then the bridge waiting 2 s for a server that wasn't running, then the tracer logging every roll. Fix all three; tracer and bridge off by default. Some short freezes are Windows controller polling (not fixable). `install_update.bat` swaps the DLL after the game closes.

**Step 8. Package.**
- **Standalone** `D:\LetItDie`: a clean install copy, diagnostics off, a root launcher `LET IT DIE.exe` and README. A fresh game asks "Enter your player name".
- **Steam mod**: right-click `Install-Mod.ps1`, **Run with PowerShell**. It finds the game, backs up Steam's DLL, and uses the logged-in account's save. `Uninstall-Mod.ps1` restores.
- **Preservation** folder: `LetItDie_Standalone.7z`, `LetItDie_SteamMod.7z`, `LetItDie_Source.7z` (no saves or traces), `SHA256SUMS.txt`, README.
- Rebuild any time with `C:\Users\<you>\LIDREA\dist\make_dist.ps1`. The standalone server ships OFF until tested (`run_lidserver.bat` is the test).

**Where things live.** `C:\Users\<you>\LIDREA` (notes 00 to 12; `06-lidserver.md`, `09-mods-menu.md`, `10-weapon-mastery.md`, `12-parry.md`).

---

## 2.3 Toy Story: Retro Roundup (the packaging reference)

**Motive / goal.** Rebuild a modern emulation collection 1:1 as our own clone, then improve it (more games, ultrawide, rebinding, gamepad), and ship both a standalone copy and a Steam mod. This thread set the two-form packaging standard and the "key scripts must check the game is in front" rule.

**Brief description.** The collection is a front-end exe with a custom Genesis emulator, an SNES emulator, a GBA emulator and a PS1 path where four PS1 games were recompiled ahead of time into PC code. Its content sits in two encrypted archives. The thread wrote an extractor, mapped every hook, and built its own clone (`roundup.exe`) from open-source emulator cores, then a Steam mod that carries every change.

### The guide

**Size:** weeks to months. Needs: Ghidra, Python, Visual Studio C++ with CMake, SDL3, Lua, libretro emulator cores (mGBA, Genesis Plus GX, Beetle PSX, SameBoy, Supafaust), a MinGW-w64 GCC (WinLibs) for cores that won't build with Microsoft's compiler.

**Step 1. Recon (static).** Install location `D:\SteamLibrary\steamapps\common\Toy Story Retro Roundup`. Workspace `C:\Users\<you>\RetroRoundupREA` with `notes\FINDINGS.md`, `PLAN.md`, `HANDOFF.txt`; back up and hash the binaries. No anti-cheat and no DRM wrapper; only Steam achievements are online.

**Step 2. Extract the content.** `assets.pie` and `pancake.pie` are ZIPs scrambled with a Murmur3 hash keyed by file offset. Write `tools\pie.py`. Check: 1,514 files, 0 CRC errors. Inside: the GB/GBC, SNES, Genesis and PS1 games, recorded playthroughs ("watch and play"), manuals, videos, soundtracks and a museum.

**Step 3. Map the special parts.**
- Genesis cheats are tables of "when the CPU reaches address X, poke RAM or jump". Infinite lives = jump over the "lives minus one" instruction. (USA and EU tables were swapped at first; check region.)
- The four PS1 games are 10,055 functions recompiled to x64, talking to the emulator through 6 memory functions and a state block (`notes\PS1_AOT.md`).
- Write `CLONE_ARCHITECTURE.md`: 14 components and a build order.

**Step 4. Build the clone** (C++, Visual Studio + CMake): Lua config loader + libretro host + SDL3 shell. `play.bat <id>` starts a game; `play.bat` alone lists ids.
- Beginner test: open the clone folder in File Explorer, type `cmd` in the address bar, press Enter, type `play.bat ps1_toystory2`, press Enter.
- Keys: arrows, Enter = Start, Z/X/C/V face buttons, Q/E shoulders, F12 screenshot, Esc quit, hold Tab = fast-forward.
- The PS1 core boots with the collection's bundled open BIOS (no Sony BIOS).

**Step 5. Improve, in this order:** recompiled-PS1 host inside the emulator; the full front end (UI art packs, 12-language text table, bitmap fonts, carousel, CRT filters running the original shader bytecode, manuals, music player, achievements, Rex menu); exact save states and rewind; watch-and-play replays (GB replays are SameBoy states, so build SameBoy matching that layout); ported cheat hooks; a Controls screen (F1) where any key, mouse or pad input can map to any button, many per button.
- Added 8 more owned PS1 games (from a user folder; the clone only points at files), disc swap F5, 3440x1440 at 144 Hz, PS1 4x resolution.
- Gamepad support, PS1 button art swapped by connected pad (the original overwrites texture data in emulated RAM).

**Step 6. Standalone package** `D:\RetroRoundup` with `RetroRoundup.exe`, relative paths, cores, the Visual C++ runtime, a `data\` folder for settings and saves. Needs a DirectX 11 GPU; Windows "N" editions need the Media Feature Pack. Rebuild with `clone\make_dist.ps1`.

**Step 7. Steam mod** ("every single change, no cherry picking"):
- A `dinput8.dll` proxy that does nothing unless the exact Steam build is present, plus a `mod\` loose-file overlay mounted ahead of the `.pie` archives.
- Data files have a hidden MurmurHash3 checksum; edits are silently rejected until you recompute it.
- Lift the 12-box carousel limit, route extra PS1 games to Beetle PSX, add full ultrawide (clear side bars each frame, widen layer targets and cameras and about a dozen hard-coded 1920-wide backdrops, keep games 16:9), unlimited rebinding, box art (8 PNGs from libretro-thumbnails, with the owner's OK).

**Step 8. Preservation.** `D:\RetroRoundup_Preservation`: `RetroRoundup_Standalone.7z` (10.8 GB), `RetroRoundup_SteamMod.7z` (3.1 GB, Install-Mod.ps1 / Uninstall-Mod.ps1), `RetroRoundup_Source.7z`, `SHA256SUMS.txt`. All passed `7z t`. Personal use only.

**Gotchas.** A test script once sent about 40 keys into a web browser after the game crashed. **Rule ever since: any key-sending script checks the game window is in front before every key.** Genesis and PS1 replays can't be reused (vendor save-state formats); SNES replays re-sync at checkpoints.

---

## 2.4 Gears of War: E-Day (a protection wall used as a parts bin)

**Motive / goal.** Study the modern Gears game and, if possible, rebuild its feel in our own Unreal Engine 5 project.

**Brief description.** The exe is Themida-packed (anti-tamper) and EasyAntiCheat is the only launch option, so code reading and running it for analysis were both a **wall**. The data files were not encrypted, so the thread read them statically: weapons, tuning, AI, levels, missions and more, then seeded a small Unreal Engine 5 rebuild with real numbers. Shelved and archived.

### The guide

**Needs:** FModel (Unreal file browser), .NET with the CUE4Parse library (from NuGet), Unreal Engine 5, Visual Studio "Game development with C++".

**Rules shown here.**
- EasyAntiCheat watches the whole PC. While another anti-cheat game (Gears Reloaded) was running, all RE tools were held. The data parser was changed so it **refuses to start whenever EasyAntiCheat is running.**
- Themida = anti-tamper = don't touch the exe. Assets only.

**Steps.**
1. Open FModel, point it at the game folder (it may first open Fortnite; pick the right game). It showed Unreal Engine 5.6 and 901,653 files.
2. Unreal files need "mappings" (a `.usmap` file) to read type names. None existed publicly for this game, so the project used Fortnite's mappings (which FModel downloads) for the engine's own types: 300 of 300 sample files loaded.
3. Write a small .NET program with CUE4Parse for bulk export.
4. Decode "Blackboard" tuning assets (named keys like `Tuning.Weapon.Firing.FireRateInShotsPerMinute`): 4,265 assets, 34,760 values. Write a generic layout solver (works for any UE5 game).
5. Decode override layers (campaign vs versus vs AI), state machines (251), utility AI, Siege waves, perks, animation databases, levels (one huge world-partition world), cover slots, missions, controls (288 actions) and more into `exports\` with notes (`WEAPONS.md`, `MECHANICS.md`, `AI.md`, `LEVELS.md`, `RECREATION_GUIDE.md`). Story text stays **local** (it's the game's text).
6. Rebuild: install Unreal Engine 5 (Epic Launcher, **Unreal Engine**, **Library**, **+**). Export seed tables (weapons, projectiles, bindings, cover, difficulty) as UE DataTables. Build a test level with a Lancer using real numbers and active reload, cover that snaps to real cover data, drone waves, health/downs from data.
   - Gotcha: the `.uproject` picker opened UEFN (Fortnite) instead of UE 5.8. Set `EngineAssociation` in the `.uproject` file to your installed engine, or use a `.bat` that opens the right editor.
7. **Shelve properly:** remove regenerable bulk (raw dumps, build folders, caches; keep mappings), 7z it to `D:\Archives\GearsEDayREA_<date>.7z`, test with `7z t`, then delete the folder yourself.

---

## 2.5 Gears of War: Insane Anthology (four Xbox 360 games in one shell)

**Motive / goal.** One "anthology" of Gears 1, 2, 3 and Judgment from the owner's own disc images, with the director's own start screen and menus (Campaigns, Horde & PVE, Versus, Options, Close Game), 60 fps, ultrawide, achievements, collectibles tracking, and later a full native recompilation. "Do it slow, do it right."

**Brief description.** Each game runs untouched in the Xenia Canary emulator, launched straight into a chapter or map using the game's own launch string. A C# shell (`GearsInsaneAnthology.exe`) gives one set of menus built from the games' own fonts and art. Emulator patches give 60 fps and wider views. Then a deeper track: decode every asset of Gears 1 and recompile its Xbox 360 code into a PC exe, which booted and rendered frames before the project was shelved for disk space.

### The guide

**Needs:** your own Xbox 360 disc images, Xenia Canary (official GitHub build), .NET/C#, Python, C (for decompressors), vgmstream (audio), and for the recomp track the open-source XenonRecomp tools, CMake, Ninja and LLVM/clang.

**Steps (emulator track).**
1. Put images in a folder (the project used `Documents\GOWisos`). Check each is the real game disc (one was a bonus disc).
2. Extract the games (`D:\GearsAnthology\extracted`). Write decompressors (LZO for Gears 1, LZX for the rest). Check all 8,269 packages decode with 0 failures. Decompile scripts to 28,125 UnrealScript classes.
3. Install Xenia Canary. Make profiles and saves in it. (Collectibles are stored in the **profile** file, not the save slot.)
4. Find each game's launch string in its menu code. Xenia accepts it, so the shell can jump straight to Act 1 Chapter 1, or a map plus mode for Versus/Horde. No game files need changing.
5. Build the C# shell: keyboard, mouse and pad menus; Options for window, resolution up to 3440x1440, frame rate, vsync, audio, difficulty, bots. It hides itself and ignores input while a game runs.
6. 60 fps and ultrawide: find each game's 30 fps lock and FOV in its graphics code and write **Xenia patches** (the game files stay untouched).
7. Horde merges 114 maps across the games; DLC maps must be copied into each game copy (Xenia loads DLC only at the title screen).
8. Menus from the games' own art: title fonts, button icons, backdrops; menu music decoded with vgmstream. Because those assets come from the owner's discs, shared builds must extract them on each player's PC.
9. Online co-op option: a self-hosted Xenia web services server plus a private VPN (Tailscale). Two-machine test pending.

**The option that hit a wall.** Putting old maps into the Gears 3 engine failed: each game has its own compiled shaders and the tools to rebuild them aren't on the discs. Documented in `OPTION_A_ASSESSMENT.md`, pivoted to "each game in its own engine".

**Recomp track (Gears 1).**
1. Export every asset type to PC formats (textures to PNG, meshes to OBJ, sounds to WAV, animations, materials, levels). 6.2 GB.
2. Use the XenonRecomp toolchain to translate the PowerPC code to C++; add missing instructions and function boundaries until errors reach 0 (33,000 functions).
3. Write the "kernel" the game expects (files, threads, memory, input, audio). Licence warning: the runtime base came from a GPLv3 project, so anything distributed from it is GPLv3.
4. Boot it: 8 game threads, fix GPU waits one by one, translate Xbox shaders to HLSL at runtime, render to Direct3D 11. Result before shelving: 145,000 draws and 1,284 frames with no crash.

**Shelved.** The D: drive was 96% full. Archive `D:\Archives\GearsAnthologyREA_<date>.7z` (tested); the owner deleted the work folders by hand (about 130 GB freed); disc images untouched. To resume: extract the 7z, re-extract the discs, rebuild, read `HANDOFF.txt`.

---
## 2.6 Black Ops 2 rebuild, then BO2 on the BO3 engine

**Motive / goal.** Take Call of Duty: Black Ops 2 (owned, Steam) and make it fully playable offline on the owner's PC: campaign, multiplayer with bots and full local progression (levels, prestige, challenges), Zombies with bots, all from one unified menu, never touching the online services. Later goal: rebuild BO2's content on the newer Black Ops 3 engine with Treyarch's official mod tools.

**Brief description.** The thread decoded BO2's data containers ("FastFiles") and its script language (GSC), wrote a decompiler and compiler, and loaded its own scripts through a sandbox-only loader DLL on an isolated copy. It rebuilt the missing match logic, made a local "Online" menu that hosts matches through the game's own System Link lobby, filled lobbies with bots at mock ranks, saved stats locally, added Zombies bots, custom playlists, weapon customization, secret weapons, achievements pages and a private cheat "Terminal". Then a second phase proved the BO2-on-BO3 route with one test map.

### The guide

**Size:** months. Needs: Ghidra, Python, Visual Studio C++, a sandbox copy of the game, Windows Firewall rules, and for phase 2 Black Ops 3 plus its free Mod Tools.

**Out of scope.** The BO2 exes are wrapped in Steam's DRM. How the thread handled that, and how a signature-check trap was dealt with in the sandbox, are **not documented here**. Only on an owned copy, only in the sandbox.

**The ethics line (important).** The stock online path runs Activision's ban check and anti-cheat reporting. The thread **refused to change ban or anti-cheat code, even locally**, and used the game's own local System Link lobby instead. It never strips licences or shares game files: the shared repo has only own tools, notes, loader source, clean-room logic, playlists, bots and an installer that applies to a BO2 folder the person already owns. The modded game must never connect to Activision servers.

**Step 1. Static decoding.**
1. Decode the FastFiles: 217 files to 13.4 GB of zone data, 0 failures. Dump 4,434 compiled scripts and 2,173 raw files.
2. Reverse the script VM's 124 opcodes from the interpreter. Write a disassembler (44,687 functions, 0 errors), a decompiler (99.45% clean), a compiler (98.93% byte-identical round trip) and a FastFile writer that rebuilds all 217 zones byte-for-byte. Notes `05` to `08` in `C:\Users\<you>\BO2REA\notes`.
3. Multiplayer bot AI is script (`maps/mp/bots`); Zombies has a leftover bot script.

**Step 2. The isolated sandbox.**
1. Copy the game to `D:\BO2REA_Sandbox\game`.
2. In Steam choose **Steam**, **Go Offline**.
3. Open an **administrator** terminal and add firewall rules that block the sandbox exes in and out, one per exe, for example:
   `New-NetFirewallRule -DisplayName "BO2 sandbox block out" -Direction Outbound -Program "D:\BO2REA_Sandbox\game\t6mp.exe" -Action Block`
   and the same with `-Direction Inbound`.
4. **Firewall lesson:** rules first applied only to the "Domain" network profile, but the Wi-Fi was "Public", so the game reached a Steam server. Turn on the Public firewall: **Windows Security**, **Firewall & network protection**, **Public network**, **On**. (The thread never changes security settings itself; the owner does.)

**Step 3. Load your own scripts.**
- The engine keeps the **first** copy of any asset it loads, so mod zones must load before patch zones. A sandbox-only loader DLL hooks the zone queue.
- The core match script `_globallogic.gsc` isn't shipped in this build (it came from online), so matches died. Write your own (49 functions for MP; ported later to Zombies).
- The loader logs the script and offset of runtime errors, and hooks the game's own error messages into that log (the developer console is disabled in this build).
- Lesson: install a new loader only while the game is closed.

**Step 4. Local "Online".**
- Local sign-in and local answers to the menu's "are you online" checks. A careful sweep of 129 sign-in checks sorted them into: leave alone, must stay "no" (stats storage, or it overwrites the local profile), answer locally (menus), and network actions (no). None are ban checks. Lesson: a global "always signed in" makes the game try real connections.
- Stats save to a local file with a version header and player ID (or the game wipes it). A guard refuses broken headers, a different player ID, or an XP drop without prestige, and makes a timestamped backup each launch.
- Playlists: own playlist file. Line format must be `mp_raid,tdm,1` (map, mode, weight with commas, no indents). 19 playlists (Standard, Hardcore, Party) with all base and DLC maps.
- Menus are compiled Lua (HavokScript). Build an extractor, disassembler and writer (rebuilds 1,144 stock menu scripts byte-for-byte), then edit the main menu. Lesson: the menu compares the number 1, not the word true.
- Find a Match chain: instant "no matches", unlimited host capacity, host a local session, minimum humans 1, keep the 45-second pregame lobby. Bots fill to your chosen count (up to 17). Lesson: always re-read the spec; the lobby was wrongly removed once.

**Step 5. Features added** (each tested in a real match loop): bots with realistic invented gamertags and random earnable calling cards; emblems through a local file-share; Combat Record; leaderboards of active local players; Create-a-Class with 10 slots; "reverse Overkill" secondaries in primary; 12-point classes; Bot Settings; two new modes ("The Long Run", "Full Gun Game"); achievements pages for all 3 modes; FOV up to 110; UI scale; Zombies offline with bots that buy, revive and explore; Zombies weapon customization; "Secret Weapons" (Zombies guns in MP and Campaign, rebalanced, unlocked after finishing the campaign on easiest); a private "Terminal" cheat page behind a private passphrase (not printed here).

**Lessons.**
- Modify the game's **own** setting; don't invent a parallel one (an external FOV row was removed after it broke the stock slider).
- Uncapped frame rate (~500 fps) broke movement; cap it.
- Campaign ignores engine-level cheats; its own cheat script runs for every mission, so the Terminal hooks there.
- Online Signaling switch defaults OFF: the game only reaches your PC and home network.

**Step 6. Package.** `D:\BO2REA_Packages`: a standalone 7z, a **clean** copy (no saves, stats, settings or name; passes first launch in all 3 modes), a standalone installer and a Steam installer that updates the owner's Steam copy (saves kept, tested on copies). Works with Steam fully closed.

**Phase 2: BO2 on the BO3 engine (official mod tools).**
- Director rule from this phase: **no opinions** ("that's risky"); give feasibility and alternate routes only.
- Proof slice: one map, Free-for-All, 4 weapons. Extract BO2 assets with OpenAssetTools (models straight to BO3's format), write your own animation reader, author weapon definitions as text GDT files, build with BO3's Linker from the command line (`gdtdb.exe /rebuild`).
- Gotchas: local unpublished mods don't show in the Mods menu (use a launch `.bat`); retail BO3 strips the console `give` command; the Linker builds into the mod-tools folder but retail loads from the base game's `mods\` folder; don't name an override the same as a stock script.
- Where it ended: retail MP crashed on injected weapons, so the route moved to the **Mod Tools Launcher** (`modtools_launcher.bat`, which the owner drives): pick the `mp_bo2rea` map, full build, Run Game in Dev mode, and the dev console `give pdw57` works. Plan: `/mnt/project-files/bo2_on_bo3_PROJECT_PLAN.txt`.

---

## 2.7 Call of Duty: Ghosts (the "BO2 philosophy" meets a wall)

**Motive / goal.** Apply the BO2 approach to Ghosts: whole multiplayer playable locally with bots, leveling, prestige, challenges and Squad Points.

**Brief description.** The script and data side decoded fully (no encryption on FastFiles; 2,274 scripts dumped; decompiler 99.7% clean). A drop-in `bink2w64.dll` passthrough loader got the game to a real local Online lobby without Steam's online services. But starting a hosted match runs into Arxan anti-tamper code, which is a **wall**. Stopped there.

### The guide
- Sandbox copy `D:\GhostsREA_Sandbox\game` with original exes kept as `*.orig.exe`; firewall block script (admin) for sandbox exes.
- Gotcha: launching the original exe from the sandbox handed off to Steam, which started a real install. Kill it and launch only the sandbox copy.
- **Standing rule born here for all games:** force borderless windowed (Ghosts setting `r_displayMode 1`) so the desktop resolution never changes.
- **Flicker incident:** a popup reopened dozens of times a second. Guards added: a popup at most once per 5 s; kill the test if any menu opens more than 6 times in 3 s; test only after 2 minutes of the owner being idle. Lesson: stop blind relaunch loops; prove statically; make each visible run different.
- **The wall:** match start passes through Arxan-protected code. The thread stopped (won't evade anti-tamper). A Private Match route got to a lobby with bot sliders, but the actual launch is inside protected code. How Arxan works or could be bypassed is **out of scope**. Options left open: build a local session-server emulator as a separate project, bank it, or keep probing around it.

---

## 2.8 Defiance and Loadout (feasibility only)

**Defiance.** Motive: bring back an MMO whose servers have been dead for over five years. Status: feasibility stage only (engine and protections step); the session went offline before a verdict. Workspace `C:\Users\<you>\DefianceREA`.

**Loadout.** Motive: play this online-only free-to-play shooter again. Findings (`C:\Users\<you>\LoadoutREA\02-feasibility.txt`): 19 unencrypted `.ARC` archives (about 5.5 GB); the dead backend did login, matchmaking, the match host, progression and version checks. A revival needs (A) a way for the client to reach a local server, (B) a clean-room backend emulator, (C) a match host, (D) bots. First target: a Steam mod overlay; standalone exe second. The exe has Steam's DRM wrapper and VAC; that handling is **out of scope** for this guide. Status: waiting on the owner's OK for a one-time network-cut capture.

---

## 2.9 Wolfenstein: Youngblood (a mods panel without touching the exe)

**Motive / goal.** A native "Mods" panel inside the game's own Options screen, with health, armor, coins, ammo, stamina, jump, lives and more.

**Brief description.** The exe has Denuvo Anti-Tamper, so **the exe is never changed**. Instead: a patch "overlay" container that the game loads beside its own files adds a script-driven panel, which sets the engine's own console variables, and a small passthrough DLL changes values that have no console variable by writing data memory only. 18 rows. Fully reversible.

### The guide

**Needs:** a hex editor, Python, Visual Studio C++, the game's own Oodle DLL (for reading its archives statically).

**Steps.**
1. Feasibility file `/mnt/project-files/youngblood/YB_00_FEASIBILITY.md`. Find the "route-around lanes": plain `.cfg` files outside the exe and archives, and the engine's built-in console variables ("cvars") for god mode, stamina and jump.
2. Extract the game's `.resources` containers statically with its own Oodle DLL. Write tools: a Flash (SWF) reader/writer and an ActionScript 2 assembler (the menus are Flash).
3. Write a container writer that adds a new patch container (`patch_5_pc.resources` plus `patch_5.texdb`) and bumps the patch level in `packagemapspec.json`. The container has two integrity hashes (this is the game's own file-format check, not the anti-tamper); reproduce them statically.
4. Back up as `.bak`; `restore_clean` checks the patch level goes back to 4.
5. Add the "Mods" panel inside Options. Open key **M** or **LT**. The Options screen wipes custom key bindings, so re-apply them every frame. Bind with `{onPress: handler}` objects (bare functions are ignored).
6. Values without cvars (coins, lives, throwables, cloak, pep, heat) go to a removable passthrough DLL doing data-memory writes only.
   - Finding those values: read-only recording passes while the owner plays. The key-send script checks the game is in front before every key (once the owner typed "ready" in another window and zero keys were sent, correctly).
7. Gold bars live in a dead online wallet, so they can't work offline. The owner chose "Store in Coins": all 552 store items repriced to coins at the game's own 8:1 rate, using the game's own unlock code and saves.
8. Final rows: Unlimited HP, HP x1-10, Unlimited Armor, Armor x1-10, Add 100 Coins, Unlimited Coins, Store in Coins, Infinite Stamina, Endless Ammo, No Reload, No Overheat, Infinite Throwables, Infinite Grenades, Jump x1-10, Unlimited Lives, Instant Cloak, Instant Pep, Skip Intros. Multipliers reset to x1 each launch; developer mode never on.

**Out of scope:** anything about Denuvo itself.

**Bug lesson.** The panel re-sent x1/off defaults when the menu reloaded, which switched cheats off. Send only changes.

---

## 2.10 Dissidia Final Fantasy (a PSP game turned into a PC exe)

**Motive / goal.** Turn the PSP game into a native PC program ("static recompilation"), Japanese version first, then the English versions and Duodecim, with PC features.

**Brief description.** A translator turned all 882,000 PSP (MIPS) instructions into C (16,226 functions, zero unknown instructions). A hand-written PSP system layer (threads, memory, timers, disc, vector unit, saves), a software renderer and then a Direct3D 11 renderer, movies with sound, music, menus and achievements. Result: one portable `Dissidia.exe` with all four discs in `D:\DissidiaLibrary`.

### The guide
1. Put your own disc images in `D:\EMU\PSP`. Workspace `C:\Users\<you>\DissidiaREA`, plan `05_plan_pc_features.txt`.
2. Write the translator: read the game's code, emit C for every instruction, split into functions.
3. Write the system layer the code expects: kernel (threads, memory, timers), disc file access, the vector unit (45 operations used), save data.
4. Write a software GPU renderer first (first pixels: the publisher logo, then the title). Then a Direct3D 11 renderer, and compare them frame by frame. That comparison found bugs in the software one (back-face culling reversed, depth not clamped).
5. Add movies with audio, music and sound effects, 30 fps, 4x resolution, a pause/settings menu (Esc, F1 or right-stick click), and achievements through rcheevos (RetroAchievements' library).
6. Three of the discs need a **one-time setup** step on your own disc using the PPSSPP emulator. The details are out of scope.
7. Package: portable `D:\DissidiaLibrary` (6.5 GB). Copy it to any PC and run `Dissidia.exe`. Raw project 7z'd.

**Status.** Tested headless only; a "white squares" graphics bug was in progress at the end.

---

## 2.11 Cyberpunk 2077 (a mod menu with community frameworks)

**Motive / goal.** A native "Ramses Mod Menu" inside the game's settings, plus a curated set of community mods, on patch 2.5.

**Brief description.** Built on the community modding frameworks. The menu is written in redscript and appears under **MOD SETTINGS** in the main and pause menus, with keyboard and controller support and 18 options.

### The guide (good beginner project for the install half)

**Step 1. Back up** the game folder's `bin`, `r6`, `red4ext` and `archive\pc\mod` folders (or make a file manifest).

**Step 2. Install the frameworks.** Download each from its official GitHub or Nexus page, unzip, and copy its folders into the game folder (each one's page says where):
- Cyber Engine Tweaks (overlay key `/` on the project's keyboard)
- redscript
- RED4ext
- ArchiveXL
- TweakXL
- Codeware
- Mod Settings
- Native Settings
Start the game once after each. **You should see:** the game reaches the main menu. **If not:** remove the last one you added and check its page for the right version for your patch.

**Step 3. Install the chosen Nexus mods.** The owner downloads them by hand from Nexus Mods into a `Downloads\Cyberpunk mods` folder, then copies them in: Let There Be Flight, Car Modification Shop, Flashlight (hold D-Pad Left), BetterLeveling (custom level cap), No Intro Videos.
- **Crash lesson:** BetterMinimap and an old vehicle-handling mod (pre-2.0) were disabled after suspected crashes. To find a crashing mod, disable mods one at a time.

**Step 4. Boot straight to the main menu** (no logos, disclaimer or "press Space"): a launch option plus a menu-system fix.

**Step 5. Write the menu in redscript.** 18 options: Infinite HP, HP x1-10, Infinite Stamina, No Reload, Bottomless Ammo Reserves, Infinite Healing Items, Inventory Never Decreases (except money), Infinite Grenades/Throwables, Eddies x1-10, Eddies don't decrease, XP x0.25-10, Player speed x1-10, Jump x1-10, Undetectable by AI, Infinite RAM, Clear Wanted, Vehicle Infinite HP, Vehicle speed.

**Fix lessons.**
- No Reload first used a debug switch that is dead in retail; switch to the game's own infinite-ammo setting (used in a car chase) and re-apply every 0.25 s.
- Bottomless Ammo: add ammo the way looting does, learn the real cap per type, top up silently below half, hide pickup popups.
- New-character crash: the menu saved x1 defaults during the session switch. Reset in memory immediately and save settings only a few seconds after you're in the world.
- Inventory Never Decreases gives back any non-money item that leaves; side effects (sell duplicates, stash copies, free crafting) are expected.

**Step 6. Package.** `D:\Archives\CyberpunkREA_<date>.7z` plus SHA-256: a reinstallable mod pack with one-command install and uninstall and a README, no saves.

---

## 2.12 Mafia: Definitive Edition (the TEMPLATE for every native mod menu)

**Motive / goal.** A full in-game mod menu that looks and feels native, works with keyboard, controller **and mouse**, and becomes the template every future native menu copies.

**Brief description.** A drop-in `dinput8.dll` that draws a tabbed overlay menu (hotkey **F7** or **L3+R3**). It calls the game's own script functions first (god mode, ammo, wanted level, money, teleport, speed limiter) and uses memory value edits only when there's no game function. Version 1.0 has god mode, health, ammo, money, unlocks, give weapons, damage multiplier and one-shot (enemies only), speed-limiter removal, car speed, vehicle god mode, timer freeze, freeze NPCs and AI cars, invisible to AI, scripted-scene unlocks, get in last car, spawn vehicles, no mission boundaries, stay on motorcycles, no reload, friendly fire, noclip, and unlock plus auto-collect collectibles.

### The template rules (every new native menu follows these)
1. Drop-in proxy DLL (`dinput8.dll`, or another DLL the game loads) that forwards every real call and starts the menu. Uninstall = delete that file.
2. Hotkey F7 on keyboard, L3+R3 on controller. Tabs.
3. **Mouse works, the menu fits the screen, and no option ever ships greyed out.** If an option can't work, remove it (the no-recoil row was removed rather than shipped dead).
4. Multipliers reset to x1 every launch.
5. Use the game's own functions first; memory value edits second.
6. Every toggle undoes itself when switched off.
7. Borderless windowed play. Back up every file the installer replaces.

### The guide

**Step 1. Check first (static, game closed).** Look at the exe on disk: this copy had **no Denuvo and no anti-cheat** (Denuvo was removed in a later patch; confirm on your install, and if it's there, route around it). Then everything is buildable. Workspace `C:\Users\<you>\MafiaDEREA`.

**Step 2. Find the game's own functions.** In Ghidra, search for the game's script function names (god mode, ammo, wanted, money, teleport, speed limiter). The menu calls these.

**Step 3. Build the DLL** in Visual Studio C++. The game looks for `dinput8.dll` in its own folder first, so yours loads. Draw the overlay in the game's graphics swapchain; read keyboard, controller and mouse.

**Step 4. Install and test properly.**
1. Package `dist\AndersMafiaMenu` with `install.ps1`.
2. Close the game.
3. Run: `powershell -ExecutionPolicy Bypass -File "<path>\install.ps1"` (Windows blocks `.ps1` by default, and the script refuses while the game is open).
4. Later builds install themselves when you close the game (a watcher copies the new DLL on exit).
5. **Lesson repeated six times:** the tester was still on the old build. After every build: restart the game, compare the build time to the launch time, check the DLL in the game folder is the new one, and make sure the build actually compiled.

**Step 5. UI rules learned.** The window scales to resolution, tabs wrap, lists scroll, the cursor stays inside the game window, clicking outside closes the menu without passing the click to the game, opening the menu pauses the game (fakes alt-tab), check for close on every frame (not only frames that draw), and hand the render target back every frame (or the game freezes).

**Step 6. Crash lessons.** Add a crash logger and minidump in the game folder early (also catch silent exits). Real causes found: calling a car mid-despawn (skip invalid objects); running commands in the middle of a game script step (run at a safe point in the game's tick); writing to a stale copy of the player after a save reload (always use the live player); a diagnostic probe. "Give all weapons" gives only the 21 real hand weapons.

**Step 7. Feature notes.**
- Vehicle god mode: reset damage values (rebuilding the car killed momentum).
- Car speed x20: boost only while seated, level and not airborne, with a per-step cap; halve grip (too much grip flips cars).
- Spawned cars come locked: unlock on spawn. "Get in last car" must call the real enter command.
- Missions switch off steal-car, break-in and lockpick: the menu keeps them on.
- Scripted scenes disable aim and weapons: re-enable only weapons and interact (enabling everything broke music).
- Damage multiplier and one-shot: hook the damage calculation, enemies only.
- No mission boundaries: a live trace of mission script steps found the "leaving mission" countdown; stop it and skip the restart unless Tommy is dead. Sound can stay faded afterwards, so the WORLD tab has **Fix sound / black screen**.
- Freeze NPCs: force walk speed 0. Invisible to AI: the awareness meter can't fill.
- No reload: iterate carried items with the game's own "is gun" check and refill through the game's reload function. Infinite reserve is a separate option.
- Friendly fire took four layers: strip invulnerable flags each frame; pass full damage for protected characters; answer "not a buddy" only on the bullet-damage path and override the "wounded at 1 HP" state for allies; and clear "ignore player hits" flags only during your shot. Log health and flags per hit to debug.
- Noclip (PLAYER tab): reads the player's own key bindings live, turns off character physics while on, freezes car physics in vehicles, no fall damage for about 10 s after.
- Collectibles: the game's own collectibles script plus a leftover developer "unlock all"; auto-collect within 30 m.
- Live probes only while the game window is focused. The developer toolkit stays in the owner's copy and never ships.

**Step 8. Ship.** `C:\Users\<you>\MafiaDEREA\dist\AndersMafiaMenu_v1.0.zip`; status notes `notes\03-build-status.txt`.

---
# Part 3. AndersCraft, the private WoW server

## 3.1 The server itself

**Motive / goal.** A personal World of Warcraft: Wrath of the Lich King (version 3.3.5a) world for the director and friends, rebuilt and heavily customized. Two realms: **Standard** (a living world full of bots) and **Hardcore** (one life). Any race with any class, any gear with bought proficiency, flying everywhere, a level cap of 255, gear that scales with level, mastery tracks, a hunter class hall, custom titles, currency, events, a death memorial and party bots.

**Brief description.** The server is **AzerothCore** (a free, open-source WoW server) with the **mod-playerbots** fork and many modules, some stock and some custom-written. Database: MySQL 8.4 on port 3309. Ports: login ("auth") 3724, Standard 8085, Hardcore 8086. Rates about 2x. Players use the 3.3.5a client (build 12340) plus one custom patch file, `patch-Z.MPQ`. A website sign-up makes accounts (3.3). A custom-content catalog lists every custom NPC, item, spell and title with its ID (`AndersCraft Modinfo.txt`, `AndersCraft Content Reference.md`).

> **What is a WoW private server?** Two programs you run on your PC: `authserver.exe` (checks logins) and `worldserver.exe` (runs the world). They store everything in a database. Players point their game at your server with a one-line file called `realmlist.wtf`.

### What you need
- A legally owned WoW 3.3.5a client (build 12340).
- Visual Studio with **Desktop development with C++** (Part 1.6), CMake (1.12), Git (1.5).
- AzerothCore's other build needs (Boost, OpenSSL). Follow AzerothCore's official Windows install wiki for the exact versions; it lists each download.
- MySQL 8.4 or MariaDB (Part 1.11), plus HeidiSQL or AndersCraft Studio (3.4) to look at tables.
- About 100 GB free on a big drive. The project used `D:\AndersCraftMASTER`.

### Step 1. Get and build the server
1. Make `D:\AndersCraftMASTER`.
2. Open a terminal there (Part 1.1).
3. Clone the playerbots-compatible AzerothCore branch that mod-playerbots' README names, into `azerothcore-wotlk`.
4. Clone `mod-playerbots` into `azerothcore-wotlk\modules\`.
5. Clone each extra module you want into `modules\` (each is its own GitHub repo). This server used, among others: transmog, account-wide mounts, autobalance (dungeon scaling), cross-faction battlegrounds, improved bank, Mythic+, AH bot, any race/any class ("arac"), npc-subclass, worgoblin (Goblin and Worgen races), world chat, PvP titles, and a set of custom `mod-anderscraft-*` modules.
6. Run CMake as the AzerothCore wiki shows to make a Visual Studio solution.
7. Open the solution and build **RelWithDebInfo** (keeps debug info so crash reports have names).
   - **You should see:** `Build\bin\RelWithDebInfo\authserver.exe` and `worldserver.exe`.
8. Run the data extractors (maps, vmaps, mmaps, dbc) from the client folder and set `DataDir` in `worldserver.conf` to the result.

> **Server-side work = read the source.** Because you have AzerothCore's source and debug info, you never need Ghidra for the server. Ghidra is only for the **client** exe.

### Step 2. Databases
1. In MySQL create `acore_auth`, `acore_world` and `acore_characters` (AzerothCore's wiki shows the commands).
2. Start `authserver.exe`, then `worldserver.exe`. On first start they apply the base SQL and updates. Module SQL applies the same way. **Start realm 1 first**: it creates module tables the second realm expects.
3. Make a GM (admin) account in the worldserver console: `account create <name> <password>` then `account set gmlevel <name> 3 -1`. Use your own strong password and never write it in shared notes.

### Step 3. Running SQL files (read this carefully, it caused most early errors)
- **Every SQL file must start with `USE acore_world;`** (or whichever database it's for). Error 1146 "table doesn't exist" means it ran against the wrong database. "No database selected" means the line is missing.
- Error 1264 "Out of range value" means a number doesn't fit the column type (signed vs unsigned). Check values against the real column types.
- Make every file **safe to run twice** (delete the rows first, then insert).
- Test data SQL inside a transaction you roll back first.
- **In HeidiSQL:** **File**, **Load SQL file...**, pick the file, press **F9** to run.
- **Big files:** HeidiSQL can fail on huge statements (error 1064 near ''). Feed the file to the command-line client instead. In **cmd** (not PowerShell):
  `mysql -u <user> -p -P 3309 acore_world < "C:\path\file.sql"`
  It asks for your password; type it. No output means success. In PowerShell, wrap it: `cmd /c '"<MySQL folder>\bin\mysql.exe" --user=<user> -p --host=127.0.0.1 --port=3309 --protocol=tcp acore_world < "<file>.sql"'`.
- **Always check the rows actually landed** afterwards (one file once silently didn't apply).
- Run numbered SQL files (01, 02, 03...) **in order**, then restart the worldserver and relaunch the client.

### Step 4. What restarts what (memorize this)
| You changed | Then do this |
|---|---|
| Server C++ code or a module | Stop the worldserver, rebuild, start it again ("relink") |
| Database rows or a `.conf` setting | Restart the worldserver |
| Client `patch-Z.MPQ` or a DBC file | Players **fully exit WoW and relaunch** (not `/reload`) |
| An addon's Lua file | `/reload` in game. A **new** file added to an addon needs a full client restart |

**Relink rules.** Windows locks a running exe, so the worldserver must be stopped to rebuild. Stop it and **leave it down** (1 to 3 minutes) until the build finishes; starting early runs the old build. The slowest part is compiling playerbots. Never start a server while a rebuild is mid-compile. To stop safely, type `server shutdown 1` in each worldserver console (it saves). After starting, check the ports are listening (3724, 8085, 8086) and the console says the world is ready.

**Start order.** auth, wait 5 s, Standard world, wait 5 s, Hardcore world (`ServerLauncher.bat` uses `timeout /t 5` between them). Hardcore started too early once and crashed because Standard hadn't finished making tables.

### Step 5. Two realms from one install (Hardcore)
- Hardcore uses the **same** worldserver, config and world database, but overrides only: realm ID, port 8086, its own characters database, hardcore on. So both realms stay identical automatically.
1. Run `realmlist_add_hardcore.sql` in HeidiSQL.
2. Start realm 1 normally.
3. Double-click `ServerLauncher_Hardcore.bat`. The first time it asks to create the hardcore characters database; press **Enter**.
- One life: death is announced, no resurrection, the fallen character is kicked. "Once More" takes you to character select (it calls the client's real logout because a dead client never sends chat commands).
- NPCs: both realms read the same world database; an NPC added on one appears on the other after a restart.
- **Both realms read one shared `playerbots.conf`.** Never edit it for one realm. Hardcore-only settings go in the Hardcore launcher as environment overrides.

### Step 6. First fixes worth knowing
- A custom "can use item" check treated an item subclass number as a bit mask; it must be `1 << SubClass`.
- "Connected then disconnected" for non-GM players: `SocketTimeOutTime` and `SocketTimeOutTimeActive` set to 0 in `worldserver.conf` mean "already timed out". Set both to their maximum.
- **AzerothCore's `*_dbc` database tables override the DBC files.** After rebuilding combat tables as files, the old database copies still won, scrambled the numbers, and every melee hit missed (a NaN). Fix the database copies too.
- Client crash on a ~580-character custom title: 3.3.5 can't handle long titles. Keep them short.
- Long titles, too-many-addons and similar client crashes: crash logs are in the client's `Errors\` folder.
- Module config spam: add each module's `.conf` file at default values.
- Performance: `MapUpdate.Threads = 1` with 750 bots was a bottleneck. Set **4** in `worldserver.conf`.

### Step 7. The client patch (`patch-Z.MPQ`)
> **What is an MPQ?** WoW's archive format. Patches are MPQs that override the base game's files.

- **The real load-order rule:** the 3.3.5 client sorts **all patch file paths alphabetically**, so `Data\patch-Z.MPQ` beats `Data\enUS\patch-enUS-Z.MPQ`. Write your changes into the patch that wins. (This caused a long "custom spell won't show" hunt.)
- **Loose files beat every MPQ**: a stray `Interface\GlueXML\CharacterCreate.lua` overrode all patches and broke race icons.
- The project merged three patches into **one** `patch-Z.MPQ` (about 7,200 files) plus an enUS copy. Big HD texture patches are left separate.
- Use Ladik's MPQ Editor (free) to look inside MPQs, or AndersCraft Studio (3.4).
- **Swapping in a new patch safely:** check `Wow.exe` is not running, back up the current `patch-Z.MPQ`, copy the new one over it, then check the copied file matches the new one.
- After a patch change: delete the client's `Cache` folder, restart the worldserver if the server side changed, and fully relaunch WoW.

### Step 8. Custom content recipe (NPCs, items, spells, titles)
1. Look up the **next free ID** for the type in `AndersCraft Content Reference.md` (ID ranges per type).
2. Write a numbered SQL file (`USE acore_world;`, idempotent, with an undo).
3. For anything the **client must display** (spells, titles, races, currency), change the client DBC **and** the server's DBC **and** the database override, so all three agree. Pack client DBCs into `patch-Z.MPQ`.
4. Logic goes in a custom module using hooks (for example "on level changed"), not in core edits.
5. Place NPCs in game as a GM: target a spot and type `.npc add <id>`.
6. Update the content catalog.
- **Every name, title, item, line of dialogue and lore is the director's to approve.** Batch proposals into one document for markup. Avoid other companies' brand names (prestige was renamed from "Paragon" to **Titan Echoes**).

**Custom spell not showing in the spellbook? Checklist:** the client decides from its own DBC (not the server); "do not display"/passive flags hide it; it needs a `SkillLineAbility` link to a class tab; it shows only once learned (`.learn <id>` as GM); check the real client DBC bytes; list every MPQ in `Data\` and `Data\enUS\`; clear `Cache\WDB`. "Access denied" writing an MPQ = another program has it open.

### Step 9. The systems, one by one (what was built and how)
- **Any race, any class:** mod-arac.
- **Any gear, bought proficiencies:** 11 weapon masters teach all weapons; armor proficiencies sold by level (Leather, Mail, Plate, Shield). Everyone gets Dual Wield. Weapon and defense skills are always maxed for level (otherwise high-level mobs made melee miss ~60%). Any one-hander in either hand; two-handers plus shield; a new **Relic** slot of its own (never steal the shirt or tabard slot).
- **Azeroth's Chosen** (Hardcore opt-in checkbox at character create): a permanent buff ("This adventurer has chosen to go it alone... Respect."). The client can't send an extra choice, so a patched copy of the client exe passes the checkbox in an unused byte; the UI is in `patch-Z` (`CharacterCreate.lua`, built on first OnShow after the screen exists). `INSTALL_chosen_ui.bat` backs up the exe and refuses while the game is open.
- **Blood Bond:** two players in a two-person group at NPC "Mark Busy" sign and seal within 2 minutes for a permanent regen buff.
- **Hardcore death crash fix:** the death announcement used a chat call on an empty session and crashed the whole server; announce from the main server loop instead.
- **Retail model converter:** reads models from a modern client (custom CASC reader) and converts them down to the 3.3.5 format with `ac_` file names. Paused (textures looked bad). Never point a retail client at the server.
- **All-zone flying:** set the "flyable" flag on 1,127 zones (server and client copies) and sell "Azeroth Flight Mastery" at level 85. Stormwind's city model marks most areas as indoors; 62 street/canal/bridge groups were flipped to outdoors.
- **Worgoblin races:** must be merged into the existing patch or it wipes the other client changes.
- **Level cap 255:** one re-runnable **generator** makes the stat, XP, pet and creature rows plus per-level combat tables, packs the client patch and installs both sides. The curve climbs steadily and spikes only in the last ~20 levels; mobs follow the same schedule. **Catch:** the core was compiled with a maximum of 125, so a config value of 255 was rejected and silently fell back to 80. Raise `MAX_LEVEL` and `GT_MAX_LEVEL` in the source to 255 and recompile.
- **World zone scaling** (custom module): mob level = the higher of its own level and the **lowest real player** in the zone; up only; bots don't count.
- **Gear scaling** (`/gearscale`): effective level = (0.4 x item level + 0.2 x rarity level + 0.4 x required level) / weights; stats, weapon damage and armor scale **up only**, relative to your level, re-applied every level-up. Tooltips show the scaled values (custom tooltip file). Mana cost = tooltip x 1.15.
- **Weapon and Armor Mastery:** 20 tracks ("Master of Swords" ... "Shields", plus Unarmed, Parrying, Defense), 10 ranks, 80 perks, Ascension prestige at 100 (`.mastery`, `/mastery`, Ctrl+M).
- **Titan Echoes:** prestige aura, `.echoes`.
- **Economy and content:** Andersian Marks currency, Marrek's Exchange, Regalia set, Heartflame, lore books, Vaultkeeper Thessaly (banker), Mirra (barber), roaming rares, a daily Bounty Board, hidden caches, The Fallen memorial, the narrator "The Voice", PvP rank titles, two bags, opt-in world chat (`.chat on`).
- **Hunter class hall:** Haeye Dynn at Raven Hill (Duskwood). Nine tame-unlock tiers, each three hunter quests (kill, meet, kill-and-learn) that grant taming of a new creature type. Level gates: Critter 80, Mechanical 102, Demon 124, Elemental 146, Dragonkin 168, Undead 189, Humanoid 211, Giant 233, Uncategorized 255 (each also needs the previous chain).
  - How "tame anything" works: Tame Beast (spell 1515) and its hidden follow-up spell 13481 both have a "beast only" mask enforced on client and server; clear it in both. The critter is made aggressive and rooted during the channel so it doesn't wander away.
  - Pets vanished on relog because the server re-checks "is tameable" when loading pets. Two core switches fix it (`AndersCraft.PetLoadTrustSaved`, `AndersCraft.TameableMode`), off in the shared config and **on for Hardcore only** through the launcher.
- **Capstone titles:** "The Unkillable" (Hardcore 255 alive), "Anders' Chosen" plus an aura (Chosen 255), and Resolute / Unyielding / Eternal (Chosen 60 / 80 / 125). New titles need **unique** bit numbers (150 to 154), synced across client DBC, server DBC and database.
- **Quest codex** "Tales From Azeroth" (Ctrl+L): every quest this character could do, with Active / Undiscovered / Complete tabs.
- **Hardcore death log** and "Final Words" feed The Fallen memorial and the website.

### Step 10. Bots policy (firm)
- **Standard realm: do not touch.** About 750 open-world bots.
- **Hardcore:** the only autonomous bot is the auction-house bot (seller only). Players summon a party of up to 5 with the UnBot addon (`/unbot` or Ctrl-B). Bots despawn instantly on dismiss, uninvite or the summoner disconnecting.
- AH bot: log in as the AH bot account, create any level 1 character, and name it in the config.
- UnBot fix: the addon sent `.playerbot ...` but the server command is `.playerbots bot ...` (plural plus "bot").

### Step 11. Custom races (secret, admin only, in progress)
- Source: race assets from a compatible community mod, brought in through the worgoblin pipeline (ChrRaces.dbc rows, a model MPQ and GlueXML changes).
- Server gate in `CharacterHandler.cpp`: race IDs at or above `AdminRaceMinId` (13, set in `worldserver.conf`) can only be created by GM level 3. A faint checkbox top-right on character create reveals them; the server is the real lock.
- First race: Mag'har Orc (ID 22).
- **Big lesson:** a cloner that copied Orc appearance rows reused their IDs. `CharSections` IDs must be globally unique; the clash wiped Orc faces, a bot rolled an Orc, and the Hardcore server crashed on boot. The cloner now gives fresh IDs. Crash stacks are in `Build\bin\RelWithDebInfo\Crashes\` (read the newest).
- The client lists playable races with a hard limit of 12; a filter keeps the list at 12 and a **Custom Race Lab** panel shows the extras. Playable IDs stop at 32 (about 11 free slots).

### Step 12. The UI addon lessons
- Code-drawn UI beats AI-made art (deleted after "looks AI made").
- **Leave Blizzard's own frames alone; add panes.** Reskinning native frames broke layouts. Change only what the director flagged.
- Minimap kept snapping back: hook the Blizzard function that re-positions it and re-apply after it.
- 1-pixel gold borders, compensated for frame scale; borders on small buttons go on the overlay layer.
- `/acmove` unlocks labelled drag boxes saved per character.
- Trimmed addons go to `Interface\AddOns_removed_<date>\` (reversible).

### Step 13. Backups, cleanup and sharing
- A **daily database backup** at 5 AM (Windows Task Scheduler) plus a button in the Control Panel. Backups in `D:\AndersCraftMASTER\_REA_backups\`.
- **No destructive live changes.** Back up first, always.
- Cleanup (130 GB down to 41.7 GB): write the plan file first, keep the live client, server, build, DBC baseline, editors, sign-up service and latest backup.
- **Sharing with a friend:** only the client's `Data\` folder matters. For a full client, the friend copies their `Data\enUS\realmlist.wtf` out, replaces the client, then puts it back. (Your own realmlist points to 127.0.0.1, which only works on your PC.) An "update pack" zip (`patch-Z.MPQ`, enUS copy and loose UI, about 156 MB) serves existing players.
- **Lock, don't sleep:** Windows key + L keeps servers running; Sleep stops them.
- **Silent launch:** `AndersCraft_Silent.vbs` starts auth, both worlds, the sign-up PHP and the tunnel hidden, from a Startup-folder shortcut; `AndersCraft_Stop.bat` stops them all.

**Where things live.** `D:\AndersCraftMASTER` (source `azerothcore-wotlk`, build `Build\bin\RelWithDebInfo`, backups `_REA_backups`, live client `AndersCraft`); notes `C:\Users\<you>\AndersCraftREA\notes` (`DESIGN_DOC.md`, `IMPLEMENTATION_QUEUE.md`, `REMAINING_WORK.md`, `CONTENT_REFERENCE.md`, `HANDOFF.txt`); SQL in `/mnt/project-files/` and `sql/classhall/01-06`.

---

## 3.2 The Control Panel app

**Motive / goal.** Run both realms from one friendly window instead of five consoles: start, stop, back up, read logs, and moderate players.

**Brief description.** `AndersCraftControlPanel.exe`, a WPF app with a crossed-swords icon. A dashboard (status lights, uptime, online counts, bots marked), start/stop/restart for auth and each world with confirmations, **Backup DB now**, a log viewer, broadcasts, per-realm consoles, and a Players tab listing every character on both realms with moderation actions.

### The guide
1. Make a WPF project (Visual Studio, **.NET desktop development**) in `D:\AndersCraftMASTER\ControlPanel\src`.
2. Read database settings from `worldserver.conf` at runtime (store nothing).
3. Status: check each process is running and its port answers.
4. **Backup DB now** runs `mysqldump` into `_REA_backups\<timestamp>`.
5. GM actions go through **SOAP** (a way to send console commands over HTTP):
   1. In `worldserver.conf` set `SOAP.Enabled = 1` and note the SOAP port.
   2. Use a GM account of level 3 or more for SOAP.
   3. Save its credentials encrypted for your Windows user (DPAPI); never in plain text.
6. Players dialog: kick, ban/unban, mute, revive, teleport, set level, money/items/mail, rename/customize/race/faction flags, reset talents, delete. Destructive actions confirm and offer a backup first. Everything is written to an audit log. Summon stays off (needs an in-game GM).
7. **Icon lesson:** an `.ico` with PNG-compressed frames showed as noise. Rebuild it with plain BMP frames at 16/32/48/256.
8. Never stop a running server while another job is building a module.
9. The old `AndersCraft_Panel.vbs` is now a tiny launcher for the new exe. Clutter from the build folder was **moved** (not deleted) into `_REA_backups`.

---

## 3.3 The sign-up page and the realm status lights

**Motive / goal.** Friends make their own game accounts from the website, and the website shows whether each realm is online.

**Brief description.** GitHub Pages can only show pages; it can't talk to a database. So there are two parts: a page on the site with the form, and a small PHP service on the PC that creates the account, reached from the internet through an **ngrok** tunnel. The same service has `status.php`, which the site reads for the realm lights.

### The guide
1. Install PHP and ngrok (Part 1.12).
2. Put the service in `D:\AndersCraftMASTER\signup`.
3. Run `create_signup_db_user.sql` once in HeidiSQL. It makes a database user that can **only** create accounts ("least privilege").
4. Put database settings and allowed web addresses in `config.local.php`. **This file holds secrets: never put it in Git or share it.**
   - `allowed_origins` must be **one** list: `'allowed_origins' => ['https://<your site>', 'https://<your domain>'],`. Writing it as several separate lists broke every request (a CORS error, visible in the browser with **F12**, **Console**).
   - Watch for accidental line breaks inside quoted passwords.
5. Email per sign-up through Formspree (free):
   1. Go to `formspree.io`, sign up, click **+ New Form**.
   2. Set **Send emails to** your address and confirm the email it sends you.
   3. Copy the form's endpoint address into your config (private).
6. Connect ngrok: on the ngrok dashboard click the **copy** icon next to your authtoken (the real one is about 49 characters; a partial paste is rejected), then run `ngrok config add-authtoken <TOKEN>`.
7. Start it with `start_signup.bat`. Run it from an **open Command Prompt** the first times so errors stay visible.
8. The service writes `data\signups.csv` and starts at sign-in (Startup folder or Task Scheduler).
9. On the website, tell players to set their realmlist to your public address and give a Discord invite button.
10. Test: make an account, log in, then delete it in the worldserver console (`.account delete <name>`).

**Status lights.** `status.php` checks the realm ports on the PC and returns JSON. Make a **read-only** MySQL user for it (`ac_status_user.sql`; replace the placeholder password with your own, and check the character database names match `CharacterDatabaseInfo` in `worldserver.conf`). Open the `status.php` address directly: **you should see** JSON with accounts, players and characters, not "counts unavailable". The site page greys a realm and shows a caution-tape "Under Maintenance" banner when the status fetch fails twice.

**"Sign-ups offline" checklist, in order.**
1. Re-run `start_signup.bat`.
2. ngrok closes instantly: usually Windows Defender quarantined it as a false positive. Open **Windows Security**, **Virus & threat protection**, **Protection history**, restore it, and add a folder exclusion plus a process exclusion for `ngrok.exe`. Then `taskkill /f /im ngrok.exe`, `winget install --id Ngrok.Ngrok --force`, `ngrok update` (old versions are refused).
3. Free ngrok allows **one** session. "Access denied" or an instant crash often means ngrok is **already running**.
4. Open the `status.php` address directly. JSON back = the server and tunnel are fine.
5. Real cause the last time: the CORS list in `config.local.php` (step 4 above). PHP re-reads the config every request, so no restart is needed.
6. `register.php` answering **405** to a normal visit means it's up and wants a form POST.

---

## 3.4 AndersCraft Studio, the free server editor

**Motive / goal.** Let any private-server owner, not just the director, build and customize an AzerothCore server without HeidiSQL, Keira3, WDBX or MPQ tools, safely and in plain English.

**Brief description.** A free, MIT-licensed, clean-room WPF app. Database editors for creatures, items, quests, loot, scripts, game objects; a DBC table editor (246 tables); a spell editor with live tooltip and icon picker; its own MPQ reader and writer; a 3D model viewer; an admin console that can even set up a new server from scratch; a Control Panel tab; themes. Public v0.9 on GitHub (`damananders/WoWPrivateServerStudio`); v0.10 with 10 themes is built locally.

### The guide

**Step 1. Plan first.** A written plan and 5 clickable mockups before any code. Beginner friendly: a setup wizard, a "what this does in game" line for every option, a 1-2-3-4 progress strip.

**Step 2. The safety model (build this before anything else).**
- Everything is read-only by default.
- Edits are **staged** (held back), each with generated SQL **and undo SQL**.
- The tables an edit touches are backed up first.
- Apply goes to a practice **sandbox** copy of the world database. Live is locked until you unlock it in Settings and type **APPLY**.
- Setup generates a script you run once as the MySQL root user. It makes limited accounts; then **Test the accounts**. Browsing stays locked until the test is green.
- The admin area asks for the admin login every time (never saved), previews, needs a typed confirm, and backs up first.

**Step 3. Build in milestones.** Wizard plus database browser (~100 tables with plain-English descriptions); creature, item and quest editors; MPQ writing from scratch (never touches the game folder; all compression types; recover names without a listfile); DBC editor with CSV in/out; spell editor with its own BLP image decoder; a full database console; a 3D model viewer (models, armor on characters, particles); friendly error messages and a log file; MariaDB support.

**Step 4. Licences.** Keira3 is AGPL and HeidiSQL is GPL (don't copy their code). WDBX and an old spell editor have no licence (don't reuse). About 300 help lines first copied from GPL AzerothCore source were **rewritten in our own words** to stay MIT (facts like column names are fine).

**Step 5. The spellbook lesson, built in.** A "Will it show in the spellbook?" check card with one-click fixes, a guided Create-a-spell, and **Send to game** (close WoW, type SEND; it writes into the patch that actually wins the load order, backs up, and uninstall restores).

**Step 6. Publish.**
1. Privacy scan: all files, both zips and the compiled DLLs (one DLL had the build path inside).
2. Re-shoot screenshots with neutral values.
3. Reset Git history to one clean commit (old screenshots were 262 MB).
4. The owner does one real sandbox run (stage, Apply, Roll back; patch install/uninstall on a **copy** of the client).
5. The PC's safety mode refuses automated pushes, so the owner runs the push: `git remote add origin <repo url>`, then `git push -u origin main --follow-tags`. If GitHub auto-created a README, merge it (never force). If a tag points at the wrong commit, move just the tag: `git push origin v0.6 --force`.
6. Release by hand (Part 1.5): paste the body from `dist\GITHUB_RELEASE_vX.md`, attach **both** zips (self-contained and framework-dependent).
7. Check the download link answers (HTTP 200) and is a valid zip. Scan the zips on VirusTotal. README says: not affiliated with Blizzard, ships no game data, no telemetry, unsigned exe (SmartScreen note).

**Step 7. Website download button.** Build the button pre-wired to the expected release address, but **don't merge until the release is live** (no dead links). Then check the link returns a real zip.

**Director to-do (v0.10).** Push `main` and the `v0.10` tag, publish the release with `dist\AndersCraftStudio-0.10.zip` and the framework-dependent zip, then point the website buttons at v0.10.

**Where things live.** `D:\AndersCraftMASTER\Studio` (`publish\`, `dist\`).

---
# Part 4. PlayStation projects

## 4.1 AnyPS, the emulator launcher

**Motive / goal.** One app that feels like a console and plays PlayStation games from PS1 to PS4 and Vita (PS5 planned) without ever leaving it. So simple that someone who can only download and run an exe can set it up. **"No seams":** you never see an emulator's own window, text or popup unless you choose to.

**Brief description.** `AnyPS.exe` is a console-style front end (WPF/.NET) that drives bundled open-source emulators: DuckStation (PS1), PCSX2 (PS2), PPSSPP (PSP), RPCS3 (PS3), shadPS4 (PS4) and Vita3K (Vita). It builds its PS3-style look from the user's **own** PS3 system software at runtime, and handles the library, multi-disc games, saves, trophies (real ones on PS3, RetroAchievements elsewhere, all shown as "Trophies"), per-game settings, controller remapping, a motion bridge, a Skylanders portal, a memory editor, profiles, themes, netplay toggles and one-press updates. Public release V2.0; V2.1 is built and tested.

### Part A: using AnyPS (a beginner can do this)

1. Download the AnyPS release 7z from the website's AnyPS page.
2. Right-click it, **7-Zip**, **Extract to "AnyPS..."**. Put the folder somewhere with lots of space (the project uses `D:\AnyPSLibrary`).
3. Double-click `AnyPS.exe`.
   - **If** Windows says "Windows protected your PC": click **More info**, then **Run anyway** (the exe is unsigned).
   - **You should see:** a setup wizard.
4. Drag your **own** console BIOS files and system software onto the window when asked (dumped from your own consoles; AnyPS never ships them). PS3 and Vita system software are official Sony downloads you supply yourself.
5. Put games in the library layout: `Games\<console>\<Game folder>\` with the game, plus its updates and DLC in the same game folder. AnyPS reads it and installs updates and DLC in the right order (game first, then update, then DLC).
6. PS4 `.pkg` files show as tiles; press **X** on one to unpack it.
7. **Controls:** the PS / Xbox button (or hold Share/View, or **Ctrl+Shift+Q**) opens the home overlay during a game: Resume, Motion mode, settings, Saves, Trophies, Volume, Quit. Double-press = overlay main page. Hold 2 s = quick menu.
8. More games folders: **Settings**, **AnyPS**, **Games folder**, **Add another** (same layout).
9. Updating: **Settings**, **AnyPS version**. It swaps only the small exe and keeps games, saves, trophies and sign-ins.
10. Moving the install: copy profiles, sign-ins, BIOS, PS3 system software and installed game data to the new folder, launch once from there, then delete the old one.

### Part B: building it

**Needs:** Visual Studio with .NET desktop (Part 1.6), SDL (controller input), 7-Zip, and each emulator's official release (portable builds).

**Step 1. Folder layout.** Everything self-contained in one folder: `Games\<console>`, `System\<console>` (user-supplied BIOS/firmware), `emu\<emulator>`. Never ship games, BIOS, firmware or Sony artwork.

**Step 2. Launch each emulator** with command-line arguments, forced borderless, on AnyPS's monitor, with its on-screen messages, hints and popups switched off. Write per-game settings into the emulator's own config before launch; read saves and trophies after.
- RPCS3 sat on a hidden "install this package?" prompt: register the game first and answer it automatically.
- Strip every PPSSPP hotkey and pause menu so its own screens never show.
- shadPS4 writes its detailed log to the console, not a file: run it directly to capture.

**Step 3. The look.** PS3-style lanes, icons pulled from the user's own firmware at runtime, hand-drawn console pictures (no Sony art), rounded corners, random background styles, themes, a native mouse pointer that hides when you use a pad.
- Lesson: console icons were reworked twice from photos and judged worse; the originals were restored. Offer a preview, and revert cleanly.

**Step 4. Library features.** Scan formats per console; merge multi-disc PS1 games into one entry (an .m3u-style disc set sharing one memory card; DuckStation swaps discs automatically); sort, search, favorites, collections, rename, covers (write a "no cover" marker so a missing cover is never fetched forever: that loop once froze the whole menu).

**Step 5. Settings.** Every emulator setting in-app with a plain-English label and a one-line description for **every** option (the first pass labelled only 5; do them all). Clean groups: Graphics, Sound, Controller, System, Advanced.

**Step 6. Extras, each with its lesson.**
- **Motion bridge:** L3+R3 makes any controller's right stick act as tilt (hold L3 = shake). Solved gyro softlocks.
- **Remap screen** writes every emulator's controls at once.
- **Mass install:** one button installs all games, DLC and updates with RPCS3 kept hidden.
- **Netplay:** RPCN (a free PSN replacement) toggle for PS3, ad hoc for PSP. An "online failsafe" reads RPCS3's log after each session and switches online off for a game that crashed in online code.
- **Memory editor** for every console (PS1 and PS2 through the PINE protocol). Some values are recalculated by the game every turn and can't be frozen; change the inputs instead.
- **Skylanders portal:** RPCS3's built-in portal remote places and removes figures (the user's own figure dumps), plus a figure editor checked against all 512 figures before writing.
- **Trophy pop-up:** match trophy sets by ID, not exact title text; RPCS3 logs each unlock twice, so parse the right line.
- **Updates check:** GitHub allows 60 unauthenticated API calls per hour, so cache results for 30 minutes and show a friendly message on error 403.

**Step 7. Debugging lessons.**
- **Overlay lag** (one input every few seconds): first a recursive scan of multi-GB game folders on every overlay build (cache it), then the real root cause found by **measuring**: the controller was polled only 6 to 17 times a second. Moving polling to another thread broke controller detection and was reverted the same night. Measure with a timing log instead of guessing, and don't claim fixed until the owner confirms in a real game.
- **A crash the next launch:** a per-game settings tweak applied on the next launch. Check the timeline before blaming anything, then restore defaults and change one setting per launch.
- One build copied a tiny stub instead of the full program: always check the exe starts on its own before installing.
- Test copies of AnyPS played navigation sounds in the background: test runs must be silent and closed.
- Never send keys while the owner is at the PC.

**Step 8. Release.**
1. A release script copies the launcher, emulators and licences, and **strips** games, BIOS, firmware (including PS3 `dev_flash`), saves, states, trophies, profiles, figures, screenshots and sign-ins.
2. Check the clean folder: zero games/BIOS/firmware/Sony assets.
3. 7z it and test it (`7z t`).
4. Upload to Google Drive. **Set sharing to "Anyone with the link"** (Restricted makes the site download and the updater get a sign-in page).
5. Check the uploaded size matches (one upload was 44 MB instead of 240 MB because it uploaded while still compressing).
6. The updater only offers a **higher** version number, so a re-spin needs a new number (for example V1.05.1).
7. Update the website's AnyPS page (changelog grouped as New Features / Improvements / Bug Fixes, dated download). Remove notes meant only for the director from public text.

**Rules.** Never break the master play copy `D:\AnyPS_DersMasterCopy`. Development in `C:\Users\<you>\AnyPSREA`. A 32-bit build is PSP-only (the other emulators are 64-bit only). Linux and macOS need the UI rebuilt in a cross-platform toolkit (WPF is Windows-only).

**Known limits.** PS4 is limited by shadPS4's compatibility (The Order 1886 runs, Bloodborne crashes). Vita uses OpenGL (Vulkan crashed on the RTX 5070). Vita licence handling is **out of scope** here; the PS4 package with an injected third-party loader stub is also out of scope.

**Director to-do.** Upload `D:\AnyPSV2.1.7z` and point the site at it.

---

## 4.2 EveryPS - Native, our own console cores

**Motive / goal.** In the director's words: "100% standalone console operation end to end for every function; fully customize, optimize, modernize and modify these old games, bring them into the new age and make them more accessible for game owners." Every PlayStation from PS1 to PS5 running in **our own code**, with no background emulator. The native edition is named **"EveryPS - Native"** (AnyPS stays the emulator edition).

**Firm sequencing (Dec 4).** Do not move to the next console until **both** the engine and the library reach 100% (99% minimum). PS1 first. One git branch per console (`native/ps1`, `native/ps2`, `native/psp`). Never touch the master play copy.

**Brief description.** Hand-written C# emulation cores built only from public hardware documentation (clean-room), checked against an "oracle" (a separate, traceable emulator used only as a reference to compare behaviour). Status: PS1 engine about 90% with 3 of 5 library games solid (Soul Blade fully; Crash Team Racing healthy); PS2 engine about 45% and library about 10% with a byte-exact GPU rasterizer; PSP engine about 70% with Death Jr. rendering its title pixel-perfect; PS3 and later 0% native.

### The guide

**Size:** years for all consoles. Needs strong C#, the public hardware documents for each console, your own BIOS dumps and discs, PCSX-Redux (PS1 oracle, headless with Lua scripting), Python with `capstone` for disassembly.

**Why clean-room.** DuckStation's licence (CC BY-NC-ND) forbids derivatives, so its core can't be reused or gutted. Bundled emulators are read-only. Even one optional feature (Gaussian audio interpolation) was left out because the only available tables are GPL.

**The method (every console).**
1. CPU interpreter first, tested instruction by instruction against the docs (PS1: 37 CPU unit tests).
2. Bus and memory map, interrupts, DMA, timers. Boot the BIOS until its logo draws.
3. GPU rasterizer. Compare your video memory to the oracle's byte for byte.
4. Disc reading, audio, video decoding.
5. Boot real games. When one goes wrong, run the same game in the oracle, find the **first** place the two differ, fix your core, then re-run the regression set before moving on.
6. Report two numbers: engine completeness and percentage of the library playable. Report **end-to-end** numbers, not just one fast part.
7. Keep a ledger of **proven** vs **hypothesized**. Correct your own analysis mistakes openly.

**PS1 milestone order (a good beginner roadmap).** R3000A CPU (delay slots, exceptions) and bus, then interrupts, then GPU drawing the BIOS screen, then DMA, then the boot logo, then a pixel-accurate rasterizer, then CD-ROM reading a real disc, then the GTE geometry coprocessor, then the first game screen, then controller and sound clock, then intro, then menus, then the 24-voice sound chip, then a playable race with memory card saves, then cycle-accurate timing.

**PS1 lessons.** Byte writes to the DMA registers must keep the other bytes. The CD data buffer must reload on each new sector. A zero block count in a video DMA means one block. CD command replies need realistic delays (~25,000 cycles) and the GPU must report "busy". An instruction cache was added with zero regressions. A tentative CD seek change regressed and was reverted (the regression gate caught it). Sound: noise, pitch modulation, reverb and volume sweeps added.
- **Opt-in "god-mode graphics":** upscaling to 2x/4x and widescreen, default build untouched.
- **The current wall:** Castlevania: Symphony of the Night and The Legend of Dragoon die on the same heap/allocation divergence that grows from tiny timing differences. Timing sweeps and patches can't fix it. It needs a reference-emulator memory snapshot at the exact failing allocation to compare.
- **Director correction:** the work once moved to PS2 too early. "We are finishing PS1." Re-read directives; don't pivot away from the stated priority.

**PS2 lessons.** "Stalled" games were often just **slow-loading** under short tests: run billions of steps before declaring a stall. A GPU rasterizer (ComputeSharp, DirectX 12 compute) was built in steps, each proven pixel-exact against the CPU version; all 23 tested library games came out byte-identical; a hybrid rule sends big batches to the GPU and keeps small and "render-to-itself" ones on the CPU. Report negative results honestly (several speed ideas were slower). Fastboot games currently stop at an EE/IOP communication step.

**PSP lessons.** CPU and FPU self-tests, the vector unit (VFPU, 51 of 51 self-tests), an ELF/PRX loader, a small kernel, the graphics engine, an ISO9660 disc reader and file functions. Homebrew boots from disc. Death Jr.'s title renders pixel-perfect; the next gate is its intro video (H.264 and Atrac3 decoding). Most retail PSP games need console keys the owner supplies; **key and encryption handling is out of scope** for this guide.

**Rules.** No standalone public release until PS1, PS2, PS3 and PSP are fully playable. Keep branches clean (a stray PS2 file once broke the PS1 build). Don't drive emulator windows on the owner's screen.

**Where things live.** `C:\Users\<you>\AnyPSREA` (branches per console), oracle `C:\Users\<you>\AnyPSREA_oracle`, findings `/mnt/project-files/PS1_FMV_findings.txt`, status `PS1_status_2026-12-03.txt`.

---
# Part 5. The apps

## 5.1 Ramses, the self-hosted AI agent (PC and phone)

**Motive / goal.** "Take back control of AI. Your assistant, on your PC." The director's own agent: it works like a cloud coding assistant but runs on the owner's computer, can learn from their own work, and can eventually carry any of the project's jobs end to end. It must work fully offline; everything online is optional and off on a new install. It is a shareable MIT product. The owner has absolute control, except one locked rule: **secrets never go out**.

**Brief description.** A Windows desktop chat app plus an Android app. It runs local models through Ollama (Qwen3 family), can optionally use an online model with the user's own key, and has tools for files, PowerShell, git, Python and reverse engineering. Every action is gated by Allow buttons and typed CONFIRM words; autonomy profiles go from Strict to Freedom; a STOP hotkey (Ctrl+Alt+End and the tray) halts everything. It has projects and threads, approved memory, a secrets vault, a Brainstorm canvas, scheduled tasks, editor plugins (VS Code, JetBrains), device read-and-fix for PC and phone, and the P.R.E.H.A. rebuild mode (5.2). Public release 1.0.21 on GitHub (`damananders/Ramses`) and the website's Ramses page.

### Using Ramses (beginner)
1. Install Ollama (Part 1.12).
2. Download the Ramses zip from the website and check its SHA-256 matches the one on the page (Part 1.5).
3. Extract it and run the exe (SmartScreen: **More info**, **Run anyway**).
4. The setup wizard looks at your PC and suggests models; let it download them.
5. Leave **Online** off unless you want internet features. Online model = needs your own API key; Internet = a separate switch for web search.
6. To use an online Anthropic model: go to `console.anthropic.com`, **API Keys**, **Create Key** (in the Default workspace). A normal key starts `sk-ant-api03-` (admin keys can't chat). Paste it in Ramses **Settings**. Never paste it anywhere else.
7. Phone: install the APK from the website (allow "install unknown apps" for your browser or file manager), or with a cable: `adb install Ramses.apk`.

### Building something like Ramses

**Needs:** Visual Studio with .NET desktop, .NET 10, Ollama, 15 to 25 GB for models; for the phone app .NET MAUI, the Android SDK and NDK, and your own signing keystore (keep its password in a local file, never in chat).

**Step 1. Write the brief first.** The full brief and decision rounds: `/mnt/project-files/halls/self-hosted-agent-brief.md`. Decisions: hybrid model routing (local by default, online optional), current hardware only, user-set guidelines (order: locked secrets rule, then global, then project, then safety rails).

**Step 2. The model layer.**
- **Biggest single lesson:** Ollama silently cut off the instructions because the context window (`num_ctx`) was too small. Fixing it raised the 8B model's score from 32% to 80%.
- Benchmark on **your own** tasks (25, then 33 to 66 from the director's history). Bigger models scored higher but slower.
- Pick the biggest model that fits your video memory, with a memory guard that refuses models that won't fit beside other running programs (the WoW server uses about 11 GB). With a 12 GB card: `qwen3:14b` for chat and code, `gemma4:12b` for images, `qwen3:8b` only for side jobs. Pinning the small helper to every role caused a "loop incident" where it invented hundreds of tool names (nothing ran; the gate held).
- Speed: slow first answers came from re-reading the whole instruction set each time. Keep the start of the prompt identical so it stays cached, and preload the model when the window opens (10-14 s down to ~3 s).
- "Good roommate": unload models within ~3 s when a game goes fullscreen; resume after.
- Model refinement: a LoRA fine-tune on 1,368 own conversations took 16 minutes; Ollama on Windows needs it converted to GGUF with llama.cpp's converter. A built-in calculator tool fixed most wrong sums.

**Step 3. The app shell (WPF).** Projects with their own threads, search, pin, archive; a chromeless window with its own title bar; the studio design language; settings as dropdowns with "Custom..."; Tutorials tab (25 how-tos); script modes from "Full-Script Dev" to "Breezy" (how much it narrates).

**Step 4. Tools and permissions.**
- Tools for files, PowerShell, Python (only in approved folders), git, web (only when Online is on).
- Every action logged with why, diff and undo.
- Profiles: Strict asks before every action; Freedom acts and reports. Risky actions (network, Windows security, startup items, pushing, publishing) **always** need a typed CONFIRM, even on Freedom. **The model can never type the confirm word itself.**
- Security pass: refuse requests not addressed to localhost or from other websites; detect planted prompt-injection files; the model can't edit its own settings, history or program files; browser password stores are off limits.
- Reliability: one status source; checklist steps can't be ticked without a real file, command or value; facts about your setup must be looked up that turn or labelled unverified; a repetition detector; a cap on tool calls per turn.

**Step 5. Secrets vault.** Keys in Windows Credential Manager (DPAPI). The agent refers to secrets by name. Secrets are scrubbed before anything goes online.

**Step 6. Memory.** "Remember ..." creates a proposed memory the user approves; project-scoped; daily snapshots; undo for any file Ramses changed; a storage manager that can offload old threads to a **private** GitHub repo and restore them.

**Step 7. Device read-and-fix.** Three device-control levels (none by default, listed apps only, full). PC: hardware, battery and energy reports, startup items, services, scheduled tasks, installed programs with last use, power plans; uninstall and end-process need a typed word; anti-cheat and needed Windows services are never touched. Phone (power levels): one-tap Usage access, a one-time grant from the PC over adb with a typed confirm, a built-in wireless-debugging shell helper (Developer options, Wireless debugging, 6-digit pairing code), and root only if already present (never unlock a bootloader: it wipes the phone).

**Step 8. The phone app.** .NET MAUI (`com.damananders.ramses`, Android 7+), sharing the core code with desktop.
- The desktop UI is a web app served by a local server, which Android can't run, so two modes were built: an on-device bridge for all endpoints, and **connected mode** (the phone uses the full desktop Ramses when reachable, paired first; from anywhere through Tailscale, with no router ports opened).
- On-device model: a small model (~1 GB) downloads itself on first run with progress. Downloads must **resume** (failed partial downloads were being thrown away).
- The phone GPU driver rejected some engine maths: catch it and fall back to CPU. Idle CPU use dropped from 85% to about 0 after a fix (checked with adb thermal logs).
- Safe-area bug: content went under the status bar and keyboard. Add safe-area padding and check content width equals screen width.
- iOS is blocked without a Mac.

**Step 9. Release.**
1. Run all tests (763 for Ramses plus 181 for PREHA at 1.0.21) and do audits.
2. **Privacy packaging:** the release contains none of the owner's personal details; first boot keeps only the name "Ramses".
3. Build the PC zip, the APK and the JetBrains plugin (built with a portable JDK and Gradle; accepting the IntelliJ licence is the user's own click).
4. Publish on GitHub Releases by hand (Part 1.5). Keep the line `Windows zip SHA-256:` exact: the installed Ramses updater reads it. Check the live files' checksums.
5. Update the website's Ramses page: copy the version and checksum from the build, verify the live file yourself, PR, then merge on the director's "green".
6. Public release needs the director's word ("publish").
- Zips over 100 MB can't live in the website repo; that's why releases live on a separate public "Ramses" repo (its Releases section only shows once the repo has a file, so push the README and licence first).

**Gotchas.** Usage limits on cloud help ran out mid-work: at ~99% stop at the last fully tested commit and package a safe build. Install updates to `C:\HnR\Agent` keeping data and settings, and never while a game is running or the owner is testing. Memory notes are guidance, not approvals: approvals are decided by the safety gate in code.

**Where things live.** Source `C:\Users\<you>\TS3REA\Ramses` (`TS3REA` is now a junction to `HnR`, see 8.1); installed app `C:\HnR\Agent`; memory `C:\HnR\Agent\data\memory`; briefing for other AIs `/mnt/project-files/ramses/RAMSES_AI_BRIEFING.md`; the owner's private knowledge base is never public.

**Director to-do.** Try the theme and JetBrains panel; grow kept jobs to 300 then retrain the helper; live-test AnyPS through Ramses.

---

## 5.2 P.R.E.H.A., the rebuild mode inside Ramses

**Motive / goal.** Point it at a website, repo, folder, .NET app, native app or game, and get back a **runnable** rebuild that behaves the same, for private use. Then "Make it yours": change the finished rebuild by plain request, and keep those changes through every future rebuild.

**Brief description.** A mode inside Ramses that shares its models, RE tools, memory and permissions. A router picks a pipeline per target. An analyst writes only a behaviour spec; a builder implements from the spec without ever seeing protected source (clean-room). Stages: capture, analyze, spec, rebuild, build, verify, with a **parity score** and a list of differences. Results: damananders.com rebuilt at 89.7% without a model and 99.7% with a local model; PREHA rebuilt its own repo 100%; a BO2 data-only rebuild scored 97.9% with the game's protection untouched. Private repo.

### The guide
1. Scope first: `/mnt/project-files/halls/preha-scope.md`.
2. Build it **separately** from the owner's installed Ramses (a separate copy or git worktree), as a standalone `preha.exe ui` with data in `%LOCALAPPDATA%`; merge later with backups, a git tag and a rollback script.
3. Router per target: Website (capture, rebuild as a local site), Repo/folder (index, build), .NET or Java (decompile, spec, clean rebuild), Native (static RE, spec, reimplement), Game (deepest: data overlay, repackage or AnyPS-core routes). Protection detection only changes the route; tests prove no bypass code exists.
4. Gates: a per-project "you own this" approval card (the user clicks it; the agent can't); "Allow live actions" needs a typed CONFIRM per run; games run **Guided** by default (pause after each stage).
5. **Verify scoreboard:** an item counts as verified only if the original and the rebuild were both run and behaved the same.
6. **Make it yours:** after a verified rebuild, change logic, content, data, UI or behaviour by request; every change is re-checked, undoable, and asks first. Fixed line: no code that breaks DRM, anti-cheat or anti-tamper; on protected games change everything **around** the protection.
7. Android NDK note: the Google SDK licence must be accepted by the user, and installing into Program Files needs admin, so install into your user folder.

---

## 5.3 AndersMod Studio, the live modding tool

**Motive / goal.** A modern, beautiful, clean-room replacement for Cheat Engine plus trainer-style apps, for **single-player games you own**, including tools to build your own cheat tables. Never usable against other players. No monetization.

**Brief description.** A private WPF app: memory scanner (all value types, unknown-value scans, a "hidden value" mode where you tap went-up/went-down), pointer scanner, byte-pattern scans, freezing, a debugger with "find what writes to this", code NOP and exact restore, Unity field pickers, `.CT` table import, custom value types, a library of installed games across launchers, themes, and the **Mod Director** wizard that plans a mod for any game. Live page at damananders.com/andersmod/; downloads published as releases only; source private. Version 0.7.3 (419 tests).

### The guide
1. **Clean-room study.** Read Cheat Engine's source for how scanners work and write notes (`M0_CheatEngine_study.md`); look at a commercial trainer's UI for ideas only. Keep a `FEATURE_PARITY.md` checklist.
2. **Process access** with standard Windows functions (OpenProcess, ReadProcessMemory, WriteProcessMemory, VirtualQueryEx). Test everything against your own small practice program first (57 tests, growing to 419).
3. **Safety guard (fails closed):** before attaching, check for any anti-cheat; if found or unsure, refuse. Approving a game approves only that exact exe (refuse shared folders like Downloads or `steamapps\common`). On Denuvo games, value scans only, never code changes (Denuvo guards code, not live values).
4. **Unity games:** IL2CPP metadata is often readable with the game closed, so you can find "gold" or "health" by name before ever attaching.
5. **First live test (Deep Rock Galactic: Survivor, single-player, no anti-cheat):**
   1. Back up the save folder first.
   2. Attach. Read values (XP climbed live).
   3. The game's own GOD_MODE flag was ignored (developer only), so use the standard method: "find what writes to" health with a hardware breakpoint, catch the damage instruction.
   4. Lesson: the game crashed after detaching because queued breakpoint traps were still pending. Drain them before detaching.
   5. Final god mode: replace the damage instruction's 4 bytes with NOPs; OFF restores the exact original bytes (verify byte-exact), then restore health, detach, close. Always offer a revert and confirm the save is untouched.
6. **Mod Director wizard:** you name the game and your wishes; it identifies the engine, protection and single vs multiplayer, then picks the easiest route per wish ("Guide me" or "Just plan it" with a draft table). Rules-based, no AI needed. Optional "Ask Ramses" bridge sends only game, engine, wishes and plan, never paths or accounts.
7. **Package and publish (release-only public repo):** make a public repo with a README, then a release (Part 1.5) with the exact zip and its SHA-256. Release notes: unzip and run, Windows 10/11 64-bit, SHA-256, safety and fair use, the SmartScreen note, antivirus may warn about memory readers, not affiliated. Repackaging gives a new SHA: always re-publish it.
8. **Website page:** build it on a local clone "Coming soon", publish the release **before** the page links to it, then the owner pushes: `git pull --rebase origin main` then `git push origin main`, and hard-refreshes.

**Director to-do.** Deep Rock gold and restart pointer; approve Swapmeat, Dysmantle and Sleeping Dogs as targets; decide releases-only vs public source.

---

## 5.4 DMA Web Studio, the website editor

**Motive / goal.** Let the director, and later anyone, edit and run their websites with no AI and no code: "so simple a 5 year old can use it", and "anything you can do with an assistant should be achievable in the app".

**Brief description.** A WPF app with a live WebView2 preview and a local server. **Easy mode** first: "Hi! Which website do you want to change?", type the address, **Get my website**, then big picture buttons (Change words or picture, Add a page, Change colors, Undo, Put it online). You click text on the page and type, like Office or Canva. **Pro mode** adds a code editor (Monaco), a terminal, and an Admin area for GitHub, Supabase, forms, Stripe, Turnstile, GoatCounter, Discord and DNS. Public v0.1.0 since Nov 27 (releases only).

### The guide
1. **Core:** WebView2 preview from a local server on 127.0.0.1; Git through Git Credential Manager; keys in Windows Credential Manager.
2. **Safe publish:** pull first, pull request by default, scan for secrets, never force-push, type **PUBLISH** to go live. An owner check (does your GitHub account have push rights?) shows "You own this site" or "View-only".
3. **Edit on the page:** click text and type with a mini toolbar (Esc cancels); images move, resize, rotate, crop, replace; add text, images, buttons, sections, video, lists, tables; drag sections; undo/redo; find and replace; broken-link check; phone view. Each edit maps back to the exact place in the source with hidden IDs added only while serving, so diffs stay tiny (tests prove unrelated bytes don't change).
4. **Admin parity** with typed confirm words (MERGE, RUN, SELL, DELETE ...): GitHub PRs/branches/issues/Actions/releases/Pages, Supabase SQL editor and row editor (shows the SQL, needs RUN, makes an undo script), auth users, storage, edge functions and secrets, Stripe, Turnstile, GoatCounter, Discord posts, Cloudflare DNS. Left by hand: billing, restoring backups.
5. **Helper chat (optional):** local Ollama model or your own API key, limited to the site folder; it asks before commands and can never type a confirm word.
6. **Edit any web address:** other people's pages become a labelled local copy in `Documents\DMA Web Studio\Pages\<host>` that can never be published back to that site; no cookies are sent; local network addresses are refused.
7. **Tests and design rules:** 217 tests, including design tests that fail the build if a solid border or a plain Windows popup comes back.
8. **Publishing the app:** privacy scan of source, history and exe (commits under a no-reply identity), `public\package_public.ps1` makes the zip and SHA-256, upload README, LICENSE (MIT) and SECURITY via GitHub's **Add file**, **Upload files**, then a release (Part 1.5). Unsigned exe = SmartScreen note; needs Git for Windows to publish sites.

**Director to-do.** Re-enable SmartScreen in the built-in browser before wider release; upload README, LICENSE and SECURITY.

**Where things live.** `C:\Users\<you>\DMAWebStudio` (`publish\DMAWebStudio.exe`, `PARITY.md`).

---
# Part 6. The website and the community

## 6.1 The website hub (damananders.com)

**Motive / goal.** One home for everything: project pages (AnyPS, AndersCraft, Ramses, AndersMod, Studio downloads), a games catalog community, accounts, donations, an arcade of original browser games, trophies and an owner control panel. Brand: **"DMA: An Enthusiast's Haven"**.

**Brief description.** A static site (plain HTML, CSS and JavaScript, no build step) hosted free on **GitHub Pages** from the repo `damananders/damananders.github.io`, with the custom domain damananders.com (bought at Porkbun; .net redirects). Everything dynamic (accounts, ratings, donations, rewards) uses **Supabase**. The landing page is one "Browse The Project Library" button leading to `/projects/`.

### The guide

**Step 1. Make the site.**
1. On GitHub make a repo named `<your user>.github.io`.
2. Add an `index.html`. Push it (Part 1.5).
3. Repo **Settings**, **Pages**: source = `main` branch. After a few minutes your site is live at `https://<your user>.github.io`.

**Step 2. Add a custom domain.**
1. Buy a domain at a registrar (about $10 to $15 a year). The ending must be real (.com, .net ...).
2. In repo **Settings**, **Pages**, **Custom domain**, type it and **Save**. This writes a `CNAME` file.
3. At the registrar's DNS settings add **four A records** for the bare domain pointing to GitHub Pages' addresses (listed in GitHub's Pages docs: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a **CNAME** record for `www` pointing to `<your user>.github.io`.
4. Wait for DNS to spread (minutes to hours).
5. Tick **Enforce HTTPS**.
6. Change every site-owned old address (canonical tags, share cards, sitemap, robots) to the new domain.
7. **Hidden second cause of breakage:** server functions that only allow the old address. Add the new domain to every allow-list: Supabase edge functions' allowed origins (then redeploy them), Supabase Auth redirect URLs, Turnstile hostnames, GoatCounter, any OAuth redirect (Battle.net etc.), and your PC services (3.3).

**Step 3. How changes go live.**
- A change is made on a branch, opened as a pull request, the automated checks (Lighthouse, link checker) must be green, the director says "green", it's merged.
- Then on the PC: GitHub Desktop, **Fetch origin**, **Pull**.
- Pages updates in a few minutes. Check with a **hard refresh** (Ctrl+F5 or Ctrl+Shift+R) or a private window.
- **"Website not updating"** usually means the edit was saved on the PC but never committed and pushed. Pages serves only what's pushed. Check the live page text.
- Several threads push to the same repo: always fetch and pull first; on a conflict, merge carefully keeping the newer content; never force.
- **One repo, one owner thread.** When a change touches another thread's page or a shared file (like the menu), hand it to that thread.

**Step 4. Cache rules.** Pages cache for about 10 minutes and the service worker serves scripts stale once. So whenever you change a script or stylesheet, bump its `?v=N` number in every page that loads it. Browsers also cache favicons separately (check by fetching the file itself).

**Step 5. Adding a new public page.** The page's HTML; an entry in the menu list; `sitemap.xml`; a share-card image (og:image; a missing image file broke the Discord preview once); a canonical URL. Test headless (Playwright) as a public visitor **and** as the owner.

**Step 6. What's on the site (built in waves).** Seasonal effects, themes and a "Classic" skin; a custom cursor ring and 30 unlockable reticles; a guided tour (easy to skip); a floating card menu with Floaty/Neat toggle and Grouped/A-Z/Custom sort; Trophy Cabinet (250 trophies with rarity tiers); `/projects/` "What I'm working on" with upvotes and comments; What's New, a Latest banner and a weekly ticker; a changelog page; a local-time clock; an interactive résumé (scrubbed to first name only); a Links page; an AnyPS page with video and a 21-screen carousel; the AndersCraft page (WoW look, Realm Charter dialogs, status lights, patch notes); the Ramses page (black/grey/white/gold); the AndersMod page; the Web Studio info page; a 404 page with its own game.
- Gold is used **only** on the Wiki-Chip Dex, the Ramses card and the trophy cup.
- Lesson: a 999px "pill" corner radius turns into a circle when buttons wrap onto two rows. Use a fixed radius.
- Lesson: renaming needs a search of **every** spelling, including Unicode non-breaking hyphens.
- **Removed:** the public "GitHub" text and links on visitor pages (checked by a headless scan); copyrighted wallpapers and a Sony-trademarked background (replaced with original art).

**Step 7. Private pages.** Owner pages use **obfuscated, unlisted addresses** (this keeps casual visitors out, not determined developers; real security is server-side). Those addresses are never written in this guide. When you move one, update every internal link.

**Step 8. The "Personal Vault" and Locker.** Full copies of other people's games are never hosted publicly. Drive files for the owner are set to **Restricted**, so only the owner signed in can open them. Drive "my-drive" links open the **clicker's** drive, so use per-file share links.

**Step 9. Release downloads on the site.** Every version bump: copy the file name and SHA-256 from the build thread, verify the live file yourself, PR, "green", merge, hard refresh. Build download buttons pre-wired to the release address but merge only once the release exists. `/releases/latest/download/<name>` avoids edits only if the file name has no version in it.

**Director to-do.** In repo Pages settings: custom domain and Enforce HTTPS; redeploy the 7 edge functions (`EDGE_FUNCTIONS_REDEPLOY.md`); add .com/.net to Turnstile, Supabase Auth URLs and GoatCounter; push the staged AndersCraft page update.

---

## 6.2 Accounts, email, captcha and donations

**Motive / goal.** Real site accounts (email or Discord sign-in) with verification and a captcha, a working email sender, and donations toward the site's monthly costs.

**Brief description.** Supabase Auth with email confirmation and Discord sign-in, Cloudflare Turnstile as the captcha, Gmail as the custom SMTP sender, optional two-factor, and Stripe donations ($75 a month goal) behind Discord sign-in. Everything ships "dark" behind a feature flag and is switched on only when setup is complete.

### The guide

**The "home steps" pattern (how every backend change was done).**
1. Open Supabase, **SQL Editor**, **New query**.
2. Paste one numbered SQL file. Click **Run**. Check the last line's expected output.
3. Repeat in number order.
4. If you see "42601 syntax error at end of input", the paste was cut off (the editor truncates large files): split into parts of 50 KB or less. A failed run saves nothing, so just re-run.
5. SQL files are written "safe to run twice".
6. Edge functions: **Edge Functions**, open the function, **Edit**, replace all the code, **Deploy**. Secrets survive redeploys (**Edge Functions**, **Secrets**). Don't paste an SQL file into the function editor.
7. Flip the feature flag in the site config. Nothing shows until flipped, so it's safe to stop halfway.

**Custom email (Gmail route, about 500 a day).**
1. Make a dedicated Gmail account.
2. Google Account, **Security**, turn on **2-Step Verification**.
3. **App passwords**, create one called "Supabase". It shows a 16-letter code **once**. (Missed it? Delete it and make a new one.)
4. Supabase, **Authentication**, **Emails**, **SMTP Settings**, **Enable Custom SMTP**: host `smtp.gmail.com`, port `465`, username = the full Gmail address, password = the app password with no spaces, sender email = the **same** Gmail, a sender name.
5. Test: **Authentication**, **Users**, **Add user**, **Send invite** to another address you own. Don't open sign-ups until it arrives.
- Email clients strip fancy CSS: build templates with tables and inline colours. "Send invite" uses the Invite template, not Confirm signup, so test with a real sign-up and "Forgot password". Plain Gmail senders can land in spam (the sign-up page warns users).

**Captcha (Turnstile).**
1. `dash.cloudflare.com`, **Turnstile**, **Add widget**.
2. Add your site's domains as hostnames. Mode **Managed**.
3. The **Site key** is public (goes in the site). The **Secret key** is private (goes in Supabase, **Authentication**, captcha settings). Turn captcha on there.
- Bug fixed: the captcha token must be inside the sign-in call's `options`, or every sign-in fails as "captcha". Supabase Auth logs show "captcha verification process failed" or "otp_expired".

**Discord sign-in and the Admin badge.** A Discord application provides sign-in; membership in the Discord server unlocks member perks. Discord only reports roles at sign-in, so admins re-sign-in after changes. Role IDs are stored as Supabase secrets (copy with Discord Developer Mode, right-click a role, **Copy Role ID**). Rate limits were once read as "not a member"; now checks run one at a time, at most every 20 minutes, and only a clear yes/no changes status.

**Owner handle.** A reserved-word list blocked everyone from the owner's handle; an owner-exemption SQL, then **Account**, **Account & security**, **Handle**.

**Donations (Stripe).**
1. Run the donations SQL; deploy two edge functions (create checkout, webhook).
2. Add two Stripe secrets in Supabase.
3. In Stripe add one webhook pointing at the Supabase function's address.
4. Stripe **Settings**, **Billing**, **Customer portal**, **Activate** (for "Manage my gift").
5. Gotcha: new Stripe accounts default to "Managed Payments"; the function turns it off for donations.
6. Check: a Supporter badge appears and the goal bar moves. If not: Stripe, **Webhooks**, the endpoint, latest delivery.
- The goal resets to $0 on the 1st of each month and shows overflow above the goal.

**Analytics.** GoatCounter (privacy-friendly). The site code is the first part of `<code>.goatcounter.com`. A Traffic tab uses a **read-only** token. Links from Twitch end in `?ref=twitch`.

---

## 6.3 The owner control panel and the rewards panels

**Motive / goal.** Change the site without code: values, switches, users, rewards, all from one owner-only page.

**Brief description.** An unlisted owner page protected by a password **and** an authenticator app (checked server-side, so it can't be faked), with a folder rail, search and many tabs: links ranking, feature switches, site values, user management (mute, ban, wipe, enforced in the database, not just the page), a Rewards folder and per-game admin hatches.

### The guide
1. Run the control-panel setup SQL in Supabase. Its last line is where you put your own 12+ character password. **Never send it to anyone.**
2. Open the control page, sign in, scan the QR code with an authenticator app, enter the 6-digit code.
   - **You should see:** a green "Live as Site Admin" strip (amber while only the password is done). Sessions last 8 hours. The SQL includes an unlink line if you lose your phone.
3. Saves reach visitors in about 5 minutes.
4. Stall bug: a new page with an old cached script. Bump the cache number.
- **Rewards folder** (5 tabs): Member (open a member's bank, grant, approve, equip, lock/unlock, remove), Catalog (add, edit, hide, bulk grant, recheck everyone), Review queue (shows the claim reason), Audit log, Discord sync health.
  - Lesson: a database function marked read-only ("STABLE") can't delete rows; a shared sign-in check that deleted expired sessions broke them. Show the real server error, not "http-400".
- **Projects blurbs** became `/projects/` with upvotes (verified members, one revocable upvote, no downvotes) and comments with one reply level.

---

## 6.4 Wiki-Chip Dex (the games catalog, once called Rate-O-Pedia)

**Motive / goal.** A community catalog of every game: info cards, ratings, reviews, lists and member profiles, tied to Discord and site accounts.

**Brief description.** Lives at `/games/`. About 336,000 games across 76 platforms (from libretro game databases for older systems and Wikidata for the rest, with about 158,000 Wikipedia descriptions). Ratings 0 to 5 shown as CPU-chip faces ("Chippers"); visitors can rate and react without signing in; members review, make lists, follow, upload covers and screenshots, and earn badges. RetroAchievements profiles can be linked. Weekly Discord recaps.

### The guide
1. Supabase backend (database, sign-in, functions, storage). Run the numbered SQL files in order (profiles, game cards, platforms, ...). Large lists are split into parts.
2. Game data is split into 4,096 small JSON files by a hash of the title so pages load fast.
3. Cover art is fetched by a scheduled GitHub Action from images that really exist; members can upload missing covers.
4. Duplicates: about 45,000 Mac/Linux copies merged into PC entries, moving ratings and reviews with them; old links redirect.
5. RetroAchievements link: one owner API key (server secret) looks up public profiles; a member proves ownership by putting `rop:<handle>` in their RA motto.
6. Buddies (friends), Opps (block list) and messages; trophies; reticles unlocked by Dex stats.
7. Rebrand from Rate-O-Pedia to **Wiki-Chip Dex**: site text, catalog, a database copy SQL, a new share image, and Discord leftovers renamed **in place** by the bot so members keep them. Search every spelling.
8. Palette: light green with black, grey and gold.

---

## 6.5 The Arcade (Supreme Lobbing, Wizard of the Sprint and friends)

**Motive / goal.** Original browser games on the site, fun on desktop and phone, with progress that follows your account.

**Brief description.** Lives at `/arcade/` on a shared game kit (1280x720 canvas, pause, gamepad, full window and true fullscreen). Games: **Review Score** (guess the review score), **Row Home**, **Supreme Lobbing** (turn-based lobbing in the style of raft-battle games, with a secret Prestige Campaign of 12 bosses with the director's own character as the final boss), and **Wizard of the Sprint** (an endless runner with gear and 20 "Incantations"; started owner-only, now public with a BETA badge). Per-card total plays and playtime.

### The guide
- **Planning mode rule:** when the director says "NO BUILDING / planning mode", only write plan documents with numbered questions.
- Review Score picks titles ~80% from popular games (Wikipedia page views gathered by a GitHub job) and ~20% random, with real covers.
- Supreme Lobbing: a shipwright store with an upgrade tree, crew stations and renaming, a camera that follows the shot, a battle intro, and a difficulty retune checked with before/after win rates. The Prestige bosses include joke foes; real friends' descriptions are private and not reproduced here.
- Wizard: story editor moved into a per-game "Admin hatch"; performance capped at ~60 fps; ghosting = the offscreen buffer wasn't cleared each frame.
- Test headless with Playwright. Merge only on green checks and the director's "merge".

---

## 6.6 The Discord server

**Motive / goal.** A community server ("Friends of DaManAnders") that matches the website and ties into it: membership verifies site accounts, reviews and go-live alerts post automatically, and site rewards become Discord roles.

**Brief description.** A script-applied refresh: 11 new roles, new categories (The Site, the Dex, REA Lab, UEFN, Stream, Staff, Archive) and 19 new channels, renaming and moving old ones to keep history. A Supabase edge function, run every minute, posts new reviews and Twitch go-live alerts and syncs 18 reward roles (8 colours, 10 badges).

### The guide
1. **Audit the server:** Server Settings, **Server Template**, make a template link, read its contents.
2. **Make a bot:** Discord Developer Portal, **New Application**, **Bot** tab, **Reset Token**, **Copy**. Save the token **alone** in a local text file next to your script (no spaces). Never use the OAuth client secret by mistake. Never paste the token anywhere else.
3. Invite the bot with Administrator **only** for the one-off refresh.
4. Run the refresh script (`refresh_server.ps1`): it's a dry run by default; add `-Apply` to really do it. It's idempotent (matches by name), backs up to JSON and keeps existing channels like #announcements. PowerShell 5.1 gotcha: wrap REST arrays with `ForEach-Object {$_}` so a list isn't treated as one item. Move channels one at a time.
5. The owner then does by hand: Onboarding questions ("What are you here for?" for interest roles, "Ping me about..." for Live/Release/Site Updates), maroon icon and banner, Admin colour, and **remove Administrator from the bot** and move the bot role just under Admin (a bot can only grant roles below itself).
6. **Feeds:** paste `discord-feeds.ts` as a Supabase edge function (its first line names it; don't paste the SQL file there), add its secrets, run the feeds SQL (a `pg_cron` minute timer). For Twitch alerts make an app at `dev.twitch.tv/console` (2FA on, unique name, redirect `http://localhost`, category Other, Confidential) and store its client ID and secret as Supabase secrets. Debug the last call with `select created, status_code, content from net._http_response order by created desc limit 1;`. Healthy output includes "twitch: offline" when not live.
7. **Reward roles:** run `make_reward_roles.ps1` (dry run, then `-Apply`); put the role IDs into the reward SQL; redeploy the feeds function. Members earn rewards into a bank and choose what to wear; nicknames mirror profile names.

**Warning.** The Admin role's ID feeds the site's admin badge: don't delete or recreate it.

**Director to-do.** Onboarding questions; icon and banner; remove Administrator from the bot.

---

## 6.7 The Twitch channel kit

**Motive / goal.** A branded Twitch channel (DaManAnders_TTV) that matches the site and sends viewers to it. A good no-code beginner project.

**Brief description.** 17 panels (stills plus animated GIFs under 600 KB), a profile banner and an offline screen in the site's maroon and amber with its fonts, plus panel text and links ending in `?ref=twitch`. Tagline: "Taking games apart · building my own stuff · retro chaos". UEFN kept minimal and last. Kit in `/mnt/project-files/twitch/`.

### The guide
1. Make images at 2x size: panels 320x100 (render 640x200), banner 1200x480 and 2400x960, offline screen 1920x1080 and 3840x2160. Twitch shows the banner wider than 1200, so use the 2x one.
2. Render them from HTML with a Node + Playwright script so text changes are one re-run.
3. Twitch creator dashboard, **Settings**, **Channel**: upload the profile picture, the **Profile Banner** and the offline image. Don't mix up the "Video Player Banner" and "Profile Banner" slots.
4. On your channel's About page, **Edit Panels**, add each panel image, its text and link from `01_PANELS_SETUP.md`. Only panels animate.
5. Donate link goes to the site's support page.
6. The site's `/stream/` page embeds the player when live; the Discord feed announces go-live.

**Director to-do.** Fill the blanks: schedule, island codes, gear, channel-point rewards.

---
# Part 7. Fortnite: Pier Pressure (UEFN)

**Motive / goal.** A full-featured 8v8 first-person shooter island in Fortnite Creative, like classic Call of Duty: two teams, ranks, challenges, dailies, weapons, augments, scorestreaks and rewards that keep players coming back. The map, teams and themes can change; the ranking, unlockables and challenges are the solid core.

**Brief description.** All gameplay lives in **Verse** (Fortnite's language) as 7 manager devices in 8 files with 0 compile errors: match, progression, weapons, scorestreaks, map events, HUD and social. The devices preload their own data: 56 ranks, 261 challenges plus 38 dailies, 48 weapons, 7 augments, 125 rewards and streak names. The original map went over UEFN's memory budget, so the geometry is being rebuilt by the director and the Verse carries over. Device links are wired by hand in the editor.

> **What is UEFN?** Unreal Editor for Fortnite, Epic's free editor for making Fortnite islands. **Verse** is its programming language. A **device** is a placeable object with settings (a spawner, a button, a team setting). Your Verse code becomes your own devices.

### The guide

**Needs:** Epic Games Launcher, Fortnite, UEFN (install from the launcher).

**Step 1. Back up.** Copy the whole project folder (`Documents\uefn_projects\<Project>`) into `_backups\<Project>_roundN` before every round of changes.

**Step 2. Build the Verse.**
1. Open the project in UEFN.
2. Top menu **Verse**, **Build Verse Code**.
   - **You should see:** no errors. Your devices only appear after a successful build.
   - **If not:** read the red lines in the Output Log and fix them one at a time.
- New files not showing? Restart UEFN.

**Step 3. Make a small test island.** Add two **Team Settings & Inventory** devices and some player spawners.

**Step 4. Place the managers.**
1. Open the **Content Drawer** (Ctrl+Space).
2. Go to **<Project> Content**, **CreativeDevices** (or search "manager").
3. Drag **one** of each of the 7 managers anywhere on the map (they're invisible).

**Step 5. Fill in each manager's Details panel** (empty slots are safe):
- match_manager: the team devices and spawners; tick AutoStartForTesting and DebugLogging while testing.
- weapon_manager: an Item Granter and a held button per weapon (start with 2 starter guns), class selectors, the fire input trigger.
- progression_manager: Menu, Store and Stats buttons.
- hud_manager: first-person camera, aim-down-sights input trigger, RespawnSeconds.
- **Links to other devices can't be carried across maps:** every `@editable` reference must be re-bound by hand to the new map's devices.

**Step 6. Island Settings.** Turn **Verse persistence** ON (saves progress). Hide the crosshair through a HUD Controller.

**Step 7. Playtest checklist.** Rank bar and XP, challenge menu, emblems, starter guns, kill feed, end-of-match card, leave and rejoin keeps progress. Copy any red Output Log lines for fixing.

**Design rules built in.** One kill pipeline (assist = last hitter within 5 s) feeds challenges, rank, streaks, effects and score. Map events roll per round with no overlap and can be switched off. Team slots are named Team1/Team2 so any theme works.

**Publishing problems and fixes.**
- **Memory calculation never finishes:** test a blank island (if it finishes fast, the problem is your project). This project used World Partition streaming, whose "spatial sampling" walks a ghost through every grid cell and hung. Watch the Fortnite client logs while you click **Project**, **Launch Memory Calculation**, then **Upload Private Version**.
- An unrelated RAM hog was a database service (MariaDB with a 15 GB buffer). Stop it in an admin terminal: `Stop-Service MariaDB`.
- UEFN validates the whole project on upload: 8 Level Sequences were bound to actors from an old deleted level, plus a missing sound. Fix in Sequencer: open the sequence, right-click the track area, **Fix Actor References**; for red bindings select the prop and **Assign Actor**; delete dead bindings; replace or delete missing audio; **Save All**. Back up first.
- An empty new project: copy in the 8 Verse files and the art folders (Ranks, UIElements, CustomWeapons, DamageElements, the ship), then restart UEFN.

**Director to-do (open calls).** Rank label "N" vs "N+1"; a duplicate "Royalty 7"; six flashlight challenges; team icons. The director is building the test map.

---

# Part 8. Housekeeping

## 8.1 The Halls (planning room) and its how-tos

**Motive / goal.** A standing planning room: new ideas get feasibility, effort and dependencies (the director picks; the room doesn't). Anything buildable is spun into its own thread, and pages or apps always go to the thread that owns them.

**Brief description.** The Halls spawned the Supreme Lobbing refinement, the control-panel overhaul, AndersMod Studio, DMA Web Studio, Ramses, P.R.E.H.A., the Mafia DE menu and the suite design spec. It also produced these handy how-tos.

### How-to: rename a folder without breaking old paths (a "junction")
Used to rename `TS3REA` to `HnR` while every old path kept working. Do it when nothing has files open there.
1. Open PowerShell.
2. Type `Rename-Item C:\Users\<you>\TS3REA HnR` and press **Enter**.
3. Type `New-Item -ItemType Junction -Path C:\Users\<you>\TS3REA -Target C:\Users\<you>\HnR` and press **Enter**.
   - **You should see:** both `TS3REA` and `HnR` in File Explorer, showing the same files.

### How-to: Windows 11 classic right-click menu (best first project)
Method 1 (no admin, fully undoable):
1. Open Command Prompt.
2. Type `reg add "HKCU\Software\Classes\CLSID\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\InprocServer32" /f /ve` and press **Enter**.
   - **You should see:** "The operation completed successfully."
3. Type `taskkill /f /im explorer.exe & start explorer.exe` and press **Enter**. (The taskbar disappears for a second and comes back.)
4. Right-click on the desktop.
   - **You should see:** the old long menu.
   - **If not:** restart the PC. If it still doesn't work, your Windows build ignores this setting; try method 2.
- **Undo:** `reg delete "HKCU\Software\Classes\CLSID\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}" /f`, then restart Explorer the same way.

Method 2 (for newer builds): Nilesoft Shell (free, open source).
1. Install it.
2. Open Terminal **as administrator** (Part 1.1).
3. `cd "C:\Program Files\Nilesoft Shell"`
4. `.\shell -register -restart` (PowerShell needs the `.\` in front).
- Undo: `.\shell -unregister -restart`.
- For the director it still failed (probably antivirus or SmartScreen blocking the register step), so it was removed: **Settings**, **Apps**, **Installed apps**, **Nilesoft Shell**, **Uninstall**.

### Other Halls lessons
- A long "stall" was really about 8 hours of PC connection drops, not hidden work.
- Dormant threads can't be woken remotely; the director opens them. Hand-offs use a paste-ready task prompt: back up, inventory, audit, migration plan, lossless move.
- A self-hosted agent on a 12 GB card runs 7B to 14B models fast; local models are weaker at long multi-step work, so the hybrid design was chosen.
- Usage directive: act on usage limits only at 99%.

---

## 8.2 Disk cleanup

**Motive / goal.** Free space safely without losing anything that matters.

**Brief description.** A report-first cleanup: list the biggest and stalest folders, sort them into four groups, write a delete script grouped by group with sizes, and run nothing until the owner says go. Result: C: went from 75.1 GB free to 153.3 GB free.

### The guide
1. Check no anti-cheat game is running.
2. Find the biggest folders on each drive. (A free tool like WinDirStat or WizTree shows this as a map.)
3. Sort everything into:
   - **(a) Trash:** installer temp copies (keep the last 24 hours), shader caches of uninstalled games, download leftovers, crash dumps, emulator temp, npm/pip caches.
   - **(b) Duplicates:** an unpacked folder you also have as a tested archive (test it first: `7z t` must report every file OK).
   - **(c) Finished workspaces:** 7z them to `D:\Archives`, test, compare file counts and checksums, then delete.
   - **(d) Owner decides:** big zips, videos, shader caches of games you still play.
4. Write a script (`DELETE_COMMANDS.ps1`) grouped A to D with the GB for each, plus a log (`cleanup_audit.md`).
5. The **owner** runs the top-level delete commands.
- **Never touch:** the AnyPS master copy, game libraries, ROMs and disc images, BIOS/firmware/saves, secrets, active source folders, the MySQL data folder and `_REA_backups`.
- The keep list included installers the owner wanted (DaVinci Resolve, Ollama setup, the Ghidra zip and others).

---

## 8.3 The project rules in one place

- **Safety code:** Part 0.2. It wins over everything.
- **No opinions:** give feasibility and alternate routes, not "that's risky". The owner owns scope.
- **Ask first** before deploying something the owner hasn't said yes to (a change once went live early; it was backed up and an undo offered).
- **Green** = approved. **NSD** = keep going into the next phase. **"Keep going"** = don't stop; take the non-destructive path.
- **One question at a time.** Batch "needs you" items and results into **one** catch-up message when the owner returns.
- **Overnight/away:** keep working until usage runs out; anything that needs the owner, save it and move on.
- **Same error about 10 times in a row:** stop and try another way.
- **Don't drive emulator or game windows on the owner's screen.** Don't test while the owner is playing.
- **PC safety mode refuses automated `git push`:** hand the owner the exact command, like `git -C "<dir>" push origin <branch>:main`.
- **GitHub releases are made by hand** by the owner (Part 1.5); then verify the live file's size and SHA-256.
- **Typed confirms** for anything risky (APPLY, PUBLISH, CONFIRM, SEND, RUN ...). Software never types them for you.
- **Two-form packaging** and a **privacy scan** before every package (Part 1.13).
- **Per-console sequencing** for native cores: finish one console to 100% before the next (Part 4.2).
- **One repo, one owner thread.** Hand changes to the thread that owns the file.
- **Never put secrets in docs, chat or screenshots.**
- **No emojis in app UIs.** Apps poppy and dead simple.
- **This guide is living:** every thread updates its section and adds a line to Appendix B when it ships something.

---

# Appendix A. Tool shelf

| Tool | What it's for | Where it's used |
|---|---|---|
| 7-Zip | Packing, unpacking and testing archives | Everywhere |
| Git, GitHub, GitHub Desktop | Version history, publishing, releases | Everywhere |
| Visual Studio (C++ and .NET) | Apps, proxy DLLs, the WoW server | Parts 2 to 5 |
| .NET 10, WPF, .NET MAUI | Desktop apps; the Android app | Parts 3 to 5 |
| Python (+ capstone, frida-tools) | Quick tools, decoders, tracing | Parts 2 and 4 |
| Node.js + Playwright | Website tests, screenshots, renders | Parts 6 and 6.7 |
| Java 21 + Ghidra | Static disassembly and decompiling | Part 2 |
| HxD | Looking at raw bytes | Part 2 |
| CMake, Ninja, LLVM/clang, MinGW-w64 GCC | C/C++ builds | Parts 2 and 3 |
| MySQL 8.4 / MariaDB, mysql.exe, HeidiSQL | Game server databases | Part 3 |
| AzerothCore + mod-playerbots | The WoW server | Part 3 |
| Ladik's MPQ Editor | WoW patch archives | Part 3 |
| PHP, ngrok, Formspree | AndersCraft sign-up | Part 3.3 |
| Ollama + Qwen3/Gemma models | Local AI for Ramses and app helpers | Part 5 |
| Android SDK (adb), NDK | Phone apps | Part 5.1 |
| Tailscale / WireGuard | Private PC-to-phone network | Part 5.1 |
| FModel, CUE4Parse | Reading Unreal Engine game files | Part 2.4 |
| Unreal Engine 5, UEFN + Verse | Rebuild tests, Fortnite island | Parts 2.4 and 7 |
| Xenia Canary, XenonRecomp | Xbox 360 games and recompiling | Part 2.5 |
| OpenAssetTools, BO3 Mod Tools | BO2 on BO3 | Part 2.6 |
| RED4ext, redscript, CET and friends | Cyberpunk menu | Part 2.11 |
| DuckStation, PCSX2, PPSSPP, RPCS3, shadPS4, Vita3K | AnyPS emulators | Part 4.1 |
| PCSX-Redux | PS1 oracle (reference) | Part 4.2 |
| ComputeSharp | GPU compute from C# | Part 4.2 |
| Supabase, Stripe, Turnstile, GoatCounter | Website backend services | Part 6 |
| GitHub Pages, Porkbun | Website hosting and domain | Part 6.1 |
| Discord Developer Portal, Twitch dev console | Bot and feeds | Parts 6.6 and 6.7 |

---

# Appendix B. Changelog of this guide

Threads: add one dated line here whenever you update a section.

- 2026-12-04: First full edition written from project memory, shared files and the thread list (No-AI how-to guide thread).
- 2026-12-04: Second edition. Every thread re-read and audited. Rewritten for total beginners: start-here path, safety code, glossary, click-by-click PC setup, and one Motive / Brief / Guide section for every thread (12 game targets, AndersCraft server, Control Panel, sign-up, Studio, AnyPS, EveryPS - Native, Ramses, P.R.E.H.A., AndersMod Studio, DMA Web Studio, website, accounts, control panel, Wiki-Chip Dex, Arcade, Discord, Twitch, Pier Pressure, Halls, disk cleanup, project rules). Secrets, private addresses and protection-bypass details are left out on purpose.
