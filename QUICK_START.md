# Quick Start - Compressor Pro

## Get Up and Running in 5 Minutes!

### Step 1: Install Node.js (2 minutes)

1. Go to https://nodejs.org/
2. Download the LTS version
3. Run the installer
4. Click "Next" through all steps
5. Restart your computer

### Step 2: Install Dependencies (2 minutes)

Open Command Prompt or PowerShell and run:

```cmd
cd path\to\compressor
npm install
```

Wait for it to complete. You'll see a lot of text - that's normal!

### Step 3: Build the App (1 minute to start, ~5 minutes to complete)

```cmd
npm run build:win
```

Grab a coffee while it builds! ☕

### Step 4: Run Your App! (30 seconds)

Find your app in one of these locations:

**Option A - Portable (Fastest):**
- Go to: `release\win-unpacked\`
- Double-click: `Compressor Pro.exe`
- Done! 🎉

**Option B - Installer:**
- Go to: `release\`
- Double-click: `Compressor-Pro-Setup-1.0.0.exe`
- Follow installation wizard
- Launch from Start Menu

---

## That's It!

You now have a fully functional file compressor app!

### What Can You Do?

✅ Compress files to ZIP, TAR, TAR.GZ, GZIP
✅ Extract compressed archives
✅ Browse archive contents without extracting
✅ Drag and drop files
✅ Adjust compression levels
✅ Password protect ZIP files

### Next Steps

- Read the full [README.md](README.md) for detailed features
- Check [WINDOWS_BUILD_GUIDE.md](WINDOWS_BUILD_GUIDE.md) for troubleshooting
- Start compressing files!

---

## Having Issues?

### "npm install" fails?

Try this:
```cmd
npm cache clean --force
npm install
```

### "npm run build:win" fails?

1. Make sure you have at least 2GB free disk space
2. Try running Command Prompt as Administrator
3. Temporarily disable antivirus

### App won't start?

1. Check Windows Defender isn't blocking it
2. Right-click the .exe → Properties → Unblock
3. Try running as Administrator

---

**Need more help?** See the detailed [WINDOWS_BUILD_GUIDE.md](WINDOWS_BUILD_GUIDE.md)

**Questions?** Create an issue on GitHub

---

Enjoy your new file compressor! 🚀
